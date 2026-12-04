// Converts photos from assets-src/<folder>/*.{jpg,jpeg,png,heic} into optimized WebP
// in public/images/<folder>/: a full image (max 1920px wide, quality 80) and, for the
// gallery, a lighter "-thumb" preview (fits 960×960, quality 76). Prints the config
// snippet with real width/height for config/content.ts.
// Usage: npm run images
import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const SRC = "assets-src";
const OUT = "public/images";
const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".heic", ".tif", ".tiff"]);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (exts.has(path.extname(e.name).toLowerCase())) out.push(p);
  }
  return out;
}

const files = await walk(SRC).catch(() => []);
if (!files.length) {
  console.log(`No images in ${SRC}/. Put photos into ${SRC}/gallery, ${SRC}/hero, ${SRC}/about ...`);
  process.exit(0);
}

for (const file of files) {
  const rel = path.relative(SRC, file);
  const folder = path.dirname(rel) === "." ? "gallery" : path.dirname(rel);
  const name = path.basename(rel, path.extname(rel)).toLowerCase().replace(/[^a-z0-9-_]+/g, "-");
  await mkdir(path.join(OUT, folder), { recursive: true });
  const target = path.join(OUT, folder, `${name}.webp`);
  const info = await sharp(file).rotate().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile(target);
  const kb = Math.round((await stat(target)).size / 1024);
  console.log(`✓ ${target} (${info.width}×${info.height}, ${kb} KB)`);
  let thumbField = "";
  if (folder === "gallery") {
    const thumb = path.join(OUT, folder, `${name}-thumb.webp`);
    await sharp(file).rotate().resize({ width: 960, height: 960, fit: "inside", withoutEnlargement: true }).webp({ quality: 76, effort: 6 }).toFile(thumb);
    console.log(`✓ ${thumb} (${Math.round((await stat(thumb)).size / 1024)} KB)`);
    thumbField = ` thumb: "/${path.relative("public", thumb)}",`;
  }
  console.log(`  { src: "/${path.relative("public", target)}",${thumbField} width: ${info.width}, height: ${info.height}, alt: { kk: "", ru: "" } },`);
}
