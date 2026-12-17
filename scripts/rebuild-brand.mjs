/**
 * Reproducible Solvex exports. The SVG files in public/brand are editable masters.
 * This script reads only those vectors; it never traces or resizes reference PNGs.
 */
import sharp from "sharp";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const masters = path.join(root, "public/brand");
const output = path.join(root, "output/brand-refined");
await mkdir(output, { recursive: true });

const variants = [
  ["solvex-logo", "Solvex_Logo_Principal", 3200],
  ["solvex-logo-white", "Solvex_Logo_Monocromatico_Branco", 3200],
  ["solvex-logo-black", "Solvex_Logo_Monocromatico_Preto", 3200],
  ["solvex-symbol", "Solvex_Simbolo_Verde", 1600],
  ["solvex-symbol-white", "Solvex_Simbolo_Branco", 1600],
  ["solvex-symbol-black", "Solvex_Simbolo_Preto", 1600],
  ["solvex-wordmark", "Solvex_Wordmark_Verde", 2400],
  ["solvex-wordmark-white", "Solvex_Wordmark_Branco", 2400],
  ["solvex-wordmark-black", "Solvex_Wordmark_Preto", 2400],
];

for (const [master, exported, width] of variants) {
  const svg = await readFile(path.join(masters, `${master}.svg`));
  if (/<(?:text|image)\b|(?:href|font-family)=/i.test(svg.toString())) {
    throw new Error(`${master}: SVG must contain self-contained paths only.`);
  }
  await copyFile(path.join(masters, `${master}.svg`), path.join(output, `${exported}.svg`));
  await sharp(svg, { density: 600 }).resize({ width }).png().toFile(path.join(output, `${exported}.png`));
}

// Compatibility assets used by the landing also come from the same vector master.
for (const [master, width] of [["solvex-logo", 1120], ["solvex-symbol", 1144]]) {
  const svg = await readFile(path.join(masters, `${master}.svg`));
  await sharp(svg, { density: 300 }).resize({ width }).webp({ lossless: true }).toFile(path.join(masters, `${master}.webp`));
}
await sharp(path.join(masters, "solvex-logo.svg"), { density: 600 }).resize({ width: 3200 }).png().toFile(path.join(masters, "solvex-logo.png"));

// Review sheet: original raster reference next to the reconstructed vectors.
const canvas = (background, foreground, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 1800 1200"><rect width="1800" height="1200" fill="${background}"/><text x="80" y="75" fill="${foreground}" font-family="Arial,sans-serif" font-size="24">${label}</text><text x="80" y="685" fill="${foreground}" font-family="Arial,sans-serif" font-size="24">Reconstrução vetorial — curvas e segmentos limpos</text></svg>`;
const reference = path.join(root, ".reference/Solvex_Brand_Kit/01 - Logos/Solvex_Logo_Referencia.png");
for (const [name, bg, fg, vector] of [["preto", "#0A0A0A", "#FFFFFF", "solvex-logo"], ["branco", "#FFFFFF", "#0A0A0A", "solvex-logo-black"]]) {
  const ref = await sharp(reference).resize({ width: 1450 }).png().toBuffer();
  const logo = await sharp(path.join(masters, `${vector}.svg`), { density: 300 }).resize({ width: 1230 }).png().toBuffer();
  await sharp(Buffer.from(canvas(bg, fg, "Referência raster recebida (preservada)"))).composite([{input: ref, left: 80, top: 105}, {input: logo, left: 185, top: 730}]).png().toFile(path.join(output, `Comparacao_Fundo_${name}.png`));
}

const rows = [];
for (const [master, exported, width] of variants) {
  const metadata = await sharp(path.join(output, `${exported}.png`)).metadata();
  if (metadata.width !== width || !metadata.hasAlpha) throw new Error(`${exported}: invalid export`);
  const stats = await sharp(path.join(output, `${exported}.png`)).stats();
  if (stats.channels[3].min !== 0 || stats.channels[3].max !== 255) throw new Error(`${exported}: invalid transparency`);
  rows.push({ master: `${master}.svg`, svg: `${exported}.svg`, png: `${exported}.png`, width: metadata.width, height: metadata.height, alpha: true });
}
await writeFile(path.join(output, "manifest.json"), JSON.stringify(rows, null, 2) + "\n");
console.log(`Verified ${rows.length} SVG/PNG pairs. Logo 3200 px; symbol 1600 px; wordmark 2400 px. Transparent, self-contained SVG paths.`);
