// Makes high-quality web copies of every photo before each build.
// Output: public/sized/<same path>-<width>.jpg at a few widths (never upscaled).
// JPEG with full colour resolution (4:4:4) so dark reds and film grain don't smear.
import { readdir, stat, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const WIDTHS = [800, 1200, 1800, 2400];
const root = path.resolve("public");
const outRoot = path.join(root, "sized");
const sources = [];

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (p !== outRoot) await walk(p);
    } else if (/\.(jpe?g|png)$/i.test(e.name)) sources.push(p);
  }
}

await walk(root);
sharp.concurrency(2);
let made = 0;
const t0 = Date.now();
for (const src of sources) {
  const rel = path.relative(root, src).replace(/\.(jpe?g|png)$/i, "");
  const srcTime = (await stat(src)).mtimeMs;
  const todo = [];
  for (const w of WIDTHS) {
    const out = path.join(outRoot, `${rel}-${w}.jpg`);
    const s = await stat(out).catch(() => null);
    if (!s || s.mtimeMs < srcTime) todo.push([w, out]);
  }
  if (!todo.length) continue;
  await mkdir(path.dirname(path.join(outRoot, rel)), { recursive: true });
  const base = sharp(src, { limitInputPixels: false }).rotate();
  await Promise.all(
    todo.map(([w, out]) =>
      base
        .clone()
        .resize({ width: w, withoutEnlargement: true })
        .jpeg({ quality: 88, chromaSubsampling: "4:4:4", mozjpeg: true })
        .toFile(out),
    ),
  );
  made += todo.length;
}
console.log(`sized images: ${made} made, ${sources.length} sources, ${((Date.now() - t0) / 1000).toFixed(1)}s`);
