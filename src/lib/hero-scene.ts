import * as THREE from "three";
import lighting from "../content/studio-environment.json";
import { createHeroModel, configureHeroRenderer } from "./hero-model";

type Options = { signal: AbortSignal; onReady: () => void };
export async function createHeroScene(
  root: HTMLDivElement,
  environmentData: ArrayBuffer,
  { signal, onReady }: Options,
) {
  const touchDevice = window.matchMedia("(any-hover: none)");
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: !touchDevice.matches,
    powerPreference: "default",
  });
  // Keep the buffer small on phones, where the symbol also rotates at rest.
  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, touchDevice.matches ? 1 : 1.7),
  );
  configureHeroRenderer(renderer);
  const scene = new THREE.Scene();
  const pixels = new Uint16Array(environmentData);
  // Reverse a lossless per-channel delta filter applied before gzip.
  for (let i = 4; i < pixels.length; i++)
    pixels[i] = (pixels[i] + pixels[i - 4]) & 65535;
  const faces = Array.from({ length: 6 }, (_, face) => ({
    width: lighting.size,
    height: lighting.size,
    mipmaps: lighting.levels
      .filter((level) => level.face === face)
      .map((level) => ({
        width: level.size,
        height: level.size,
        data: pixels.subarray(level.offset, level.offset + level.length),
      })),
  }));
  // The Three cube loader accepts raw mip records; its public TS type uses CompressedTexture[].
  const environment = new THREE.CompressedCubeTexture(
    faces as unknown as THREE.CompressedTexture[],
  );
  environment.type = THREE.HalfFloatType;
  environment.colorSpace = THREE.LinearSRGBColorSpace;
  environment.isPMREMTexture = true;
  environment.generateMipmaps = false;
  environment.minFilter = THREE.LinearMipmapLinearFilter;
  environment.needsUpdate = true;
  // Preserve the cube orientation used by the original render target.
  renderer.initTexture(environment);
  environment.isRenderTargetTexture = true;
  scene.environment = environment;
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0, 6.6);
  const model = createHeroModel(scene);
  const group = model.group;
  let initialized = false;
  let disposed = false,
    paused = false,
    visible = true,
    frame = 0,
    targetX = 0.16,
    targetY = -0.36;
  const stop = () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
  const draw = (time = 0) => {
    frame = 0;
    if (disposed || paused || !visible || document.hidden) return;
    if (touchDevice.matches) {
      // Trace an orbit around the model like a cursor circling the viewport.
      const orbit = time * 0.001;
      targetX = 0.16 + Math.sin(orbit) * 0.22;
      targetY = -0.36 + Math.cos(orbit) * 0.38;
      const targetZ = -0.1 + Math.sin(orbit + 0.6) * 0.12;
      group.rotation.z += (targetZ - group.rotation.z) * 0.14;
    }
    group.rotation.x += (targetX - group.rotation.x) * 0.14;
    group.rotation.y += (targetY - group.rotation.y) * 0.14;
    renderer.render(scene, camera);
    if (
      touchDevice.matches ||
      Math.abs(targetX - group.rotation.x) +
        Math.abs(targetY - group.rotation.y) >
        0.00025
    )
      frame = requestAnimationFrame(draw);
  };
  const requestDraw = () => {
    if (!disposed && !paused && visible && !document.hidden && !frame)
      frame = requestAnimationFrame(draw);
  };
  const resize = () => {
    if (disposed) return;
    // Layout dimensions exclude the hero scroll transform and CSS float.
    const width = root.clientWidth;
    const height = root.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = 6.6 / Math.min(1, camera.aspect);
    camera.updateProjectionMatrix();
    if (initialized && visible && !document.hidden)
      renderer.render(scene, camera);
    requestDraw();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    targetX = 0.16 + (event.clientY / window.innerHeight - 0.5) * 0.52;
    targetY = -0.36 + (event.clientX / window.innerWidth - 0.5) * 0.86;
    requestDraw();
  };
  const leave = () => {
    targetX = 0.16;
    targetY = -0.36;
    requestDraw();
  };
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    root.closest(".hero-art")?.setAttribute("data-in-view", String(visible));
    if (visible) {
      if (paused && initialized) renderer.render(scene, camera);
      else requestDraw();
    } else stop();
  });
  const pageVisibility = () => {
    if (document.hidden) stop();
    else if (paused && initialized && visible) renderer.render(scene, camera);
    else requestDraw();
  };
  const dimensions = new ResizeObserver(resize);
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    stop();
    viewport.disconnect();
    dimensions.disconnect();
    document.removeEventListener("visibilitychange", pageVisibility);
    window.removeEventListener("pointermove", move, true);
    document.documentElement.removeEventListener("pointerleave", leave);
    signal.removeEventListener("abort", dispose);
    model.dispose();
    environment.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
  signal.addEventListener("abort", dispose, { once: true });
  try {
    if (signal.aborted) {
      dispose();
      return null;
    }
    root.appendChild(renderer.domElement);
    resize();
    stop();
    await renderer.compileAsync(scene, camera);
    if (disposed || signal.aborted) {
      dispose();
      return null;
    }
    renderer.render(scene, camera);
    initialized = true;
    onReady();
    dimensions.observe(root);
    viewport.observe(root.closest(".hero") ?? root);
    document.addEventListener("visibilitychange", pageVisibility);
    window.addEventListener("pointermove", move, {
      passive: true,
      capture: true,
    });
    document.documentElement.addEventListener("pointerleave", leave);
    requestDraw();
    return {
      setPaused(value: boolean) {
        paused = value;
        if (paused) stop();
        else requestDraw();
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
