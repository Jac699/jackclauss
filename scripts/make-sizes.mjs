// Makes high-quality web copies of every photo before each build.
// Output: public/sized/<same path>-<width>.jpg at a few widths (never upscaled).
// JPEG with full colour resolution (4:4:4) so dark reds and film grain don't smear.
import { readdir, stat, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const WIDTHS = [800, 1200, 1800, 2400];
// Smooth dark tones (spotlit walls, red curtains) break into visible bands ("strips") if the
// file stores them as flat steps. A fine, film-like grain of about 1.3 levels, encoded at a
// quality high enough to keep it, hides those steps. Bump VERSION to remake every copy.
const GRAIN = 1.3;
const QUALITY = 94;
const VERSION = "grain-1.3-q94-colour";
const root = path.resolve("public");
const outRoot = path.join(root, "sized");
const sources = [];

// Gaussian noise, softened over about a pixel so the JPEG encoder keeps it.
function grainField(w, h) {
  const n = new Float32Array(w * h);
  for (let i = 0; i < n.length; i += 2) {
    const u = Math.random() || 1e-9;
    const r = Math.sqrt(-2 * Math.log(u));
    const t = 2 * Math.PI * Math.random();
    n[i] = r * Math.cos(t);
    if (i + 1 < n.length) n[i + 1] = r * Math.sin(t);
  }
  const tmp = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    const o = y * w;
    for (let x = 0; x < w; x++) {
      tmp[o + x] = (n[o + (x > 0 ? x - 1 : x)] + 2 * n[o + x] + n[o + (x < w - 1 ? x + 1 : x)]) / 4;
    }
  }
  const scale = GRAIN / 0.375; // a [1,2,1] blur both ways shrinks the spread to 0.375
  for (let y = 0; y < h; y++) {
    const up = (y > 0 ? y - 1 : y) * w, o = y * w, dn = (y < h - 1 ? y + 1 : y) * w;
    for (let x = 0; x < w; x++) n[o + x] = ((tmp[up + x] + 2 * tmp[o + x] + tmp[dn + x]) / 4) * scale;
  }
  return n;
}

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (p !== outRoot) await walk(p);
    } else if (/\.(jpe?g|png)$/i.test(e.name)) sources.push(p);
  }
}

await walk(root);
await mkdir(outRoot, { recursive: true });
const stampFile = path.join(outRoot, ".version");
const stamp = await readFile(stampFile, "utf8").catch(() => "");
const remakeAll = stamp.trim() !== VERSION;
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
    if (remakeAll || !s || s.mtimeMs < srcTime) todo.push([w, out]);
  }
  if (!todo.length) continue;
  await mkdir(path.dirname(path.join(outRoot, rel)), { recursive: true });
  const base = sharp(src, { limitInputPixels: false }).rotate();
  for (const [w, out] of todo) {
    // Resize at 16 bits, then add the grain before rounding to 8 bits.
    const { data, info } = await base
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .removeAlpha()
      .toColourspace("rgb16")
      .raw({ depth: "ushort" })
      .toBuffer({ resolveWithObject: true });
    const px = new Uint16Array(data.buffer, data.byteOffset, data.length / 2);
    const grain = grainField(info.width, info.height);
    const C = info.channels;
    const out8 = Buffer.allocUnsafe(px.length);
    // Each colour gets grain in proportion to its own strength, so a deep red stays clean red
    // instead of picking up grey speckle in its empty green and blue.
    for (let p = 0, i = 0; i < px.length; p++, i += C) {
      let mx = 0;
      for (let c = 0; c < C; c++) if (px[i + c] > mx) mx = px[i + c];
      const m = mx / 257 + 4;
      for (let c = 0; c < C; c++) {
        const lv = px[i + c] / 257;
        const v = Math.round(lv + (grain[p] * (lv + 4)) / m);
        out8[i + c] = v < 0 ? 0 : v > 255 ? 255 : v;
      }
    }
    await sharp(out8, { raw: { width: info.width, height: info.height, channels: C } })
      .jpeg({ quality: QUALITY, chromaSubsampling: "4:4:4" })
      .toFile(out);
  }
  made += todo.length;
}
await writeFile(stampFile, VERSION);
console.log(`sized images: ${made} made, ${sources.length} sources, ${((Date.now() - t0) / 1000).toFixed(1)}s`);
