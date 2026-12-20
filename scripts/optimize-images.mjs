// Convert raster images in src/assets to WebP, once, and commit the result.
// The build does no image compression, so what is committed is what ships.
//
// Run: npm run images -- shot.png other.jpg   convert these files (names inside src/assets)
//      npm run images                          list the PNG/JPEG files that have no .webp yet
//
// Then import the .webp where the image is used and delete the original.

import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve, extname, basename } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const assets = resolve(__dirname, '../src/assets');

const MAX_WIDTH = 1600; // cards render at most ~720 CSS px wide; this covers 2x screens
const QUALITY = 80;
const RASTER = new Set(['.png', '.jpg', '.jpeg']);

const webpName = (file) => `${basename(file, extname(file))}.webp`;

const files = process.argv.slice(2);

if (files.length === 0) {
  const present = await readdir(assets);
  const pending = present.filter(
    (file) => RASTER.has(extname(file).toLowerCase()) && !present.includes(webpName(file)),
  );
  console.log(pending.length > 0
    ? `No files named. PNG/JPEG in src/assets with no .webp yet:\n${pending.map((file) => `  ${file}`).join('\n')}\nConvert with: npm run images -- <file> [<file> ...]`
    : 'Every PNG/JPEG in src/assets already has a .webp.');
}

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;

for (const file of files) {
  // basename: only files directly inside src/assets, whatever path was typed.
  const input = resolve(assets, basename(file));
  const output = resolve(assets, webpName(file));
  const info = await sharp(input)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY, effort: 6 })
    .toFile(output);
  console.log(`  ✓ ${file} → ${basename(output)}  ${info.width}×${info.height}  ${kb(info.size)}`);
}
