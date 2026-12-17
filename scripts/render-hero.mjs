import { createServer } from "node:http";
import { writeFile, mkdir } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";
import { chromium } from "@playwright/test";
import sharp from "sharp";
await mkdir("public/brand", { recursive: true });
const entry = `
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {createHeroModel,configureHeroRenderer} from './src/lib/hero-model.ts';
const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
renderer.setSize(2048,2048);configureHeroRenderer(renderer);document.body.appendChild(renderer.domElement);
const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.set(0,0,6.6);
const pmrem=new THREE.PMREMGenerator(renderer);const room=new RoomEnvironment();const env=pmrem.fromScene(room,.04);scene.environment=env.texture;room.dispose();pmrem.dispose();
const model=createHeroModel(scene);await renderer.compileAsync(scene,camera);renderer.render(scene,camera);
const gl=renderer.getContext();const chunks=[],levels=[];let offset=0;
for(let face=0;face<6;face++)for(let lod=0;lod<env.texture.mipmaps.length;lod++){
 const size=env.width>>lod;renderer.setRenderTarget(env,face,lod);const pixels=new Uint16Array(size*size*4);
 gl.readPixels(0,0,size,size,gl.RGBA,gl.HALF_FLOAT,pixels);const error=gl.getError();if(error)throw new Error('Readback '+error);
 chunks.push(new Uint8Array(pixels.buffer));levels.push({face,lod,size,offset,length:pixels.length});offset+=pixels.length;
}
const packed=new Uint8Array(offset*2);let byteOffset=0;for(const chunk of chunks){packed.set(chunk,byteOffset);byteOffset+=chunk.length;}
renderer.setRenderTarget(null);renderer.render(scene,camera);
await fetch('/environment',{method:'POST',body:packed});
await fetch('/metadata',{method:'POST',body:JSON.stringify({size:env.width,levels})});
const png=await new Promise(resolve=>renderer.domElement.toBlob(resolve,'image/png'));
await fetch('/poster',{method:'POST',body:png});
window.renderComplete=true;
`;
const bundled = await build({
  stdin: { contents: entry, resolveDir: process.cwd(), loader: "ts" },
  bundle: true,
  format: "esm",
  write: false,
  minify: false,
});
const server = createServer(async (req, res) => {
  if (req.method === "POST") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const data = Buffer.concat(chunks);
    if (req.url === "/environment") {
      const delta = new Uint16Array(
        data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
      );
      for (let i = delta.length - 1; i >= 4; i--)
        delta[i] = (delta[i] - delta[i - 4]) & 65535;
      const compressed = gzipSync(new Uint8Array(delta.buffer), { level: 9 });
      await writeFile("public/brand/studio-environment.bin.gz", compressed);
      console.log(
        "Lossless baked lighting:",
        data.length,
        "→",
        compressed.length,
        "bytes",
      );
    }
    if (req.url === "/metadata")
      await writeFile("src/content/studio-environment.json", data);
    if (req.url === "/poster") {
      await writeFile("public/brand/hero-3d-master.png", data);
      for (const width of [768, 1280, 2048])
        await sharp(data)
          .resize(width, width)
          .webp({ quality: 95, alphaQuality: 100 })
          .toFile("public/brand/hero-3d-" + width + ".webp");
    }
    res.end("ok");
    return;
  }
  if (req.url === "/scene.mjs") {
    res.setHeader("content-type", "text/javascript");
    res.end(bundled.outputFiles[0].text);
    return;
  }
  res.setHeader("content-type", "text/html");
  res.end(
    '<!doctype html><body style="margin:0;background:transparent"><script type="module" src="/scene.mjs"></script></body>',
  );
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
});
try {
  const page = await browser.newPage({
    viewport: { width: 2048, height: 2048 },
  });
  page.on("pageerror", (e) => console.error(e));
  page.on("console", (message) => {
    if (message.type() === "error") console.error(message.text());
  });
  await page.goto("http://127.0.0.1:" + server.address().port);
  await page.waitForFunction(() => window.renderComplete, undefined, {
    timeout: 60000,
  });
  console.log("Poster and baked lighting generated.");
} finally {
  await browser.close();
  server.close();
}
