// Shrinks the images in /public so pages load faster (page speed affects Google ranking).
// Resizes oversized pictures and re-compresses them, keeping the same file names.
// A file is only replaced when the new version is smaller. To get the originals back: npm run images -- --force
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');

// Largest width each kind of image is ever shown at (×2 for sharp phone screens)
function maxWidth(rel) {
  if (/slider\//.test(rel)) return 1920;
  if (/logo\.png$/.test(rel)) return 600;
  if (/video\/thumb\//.test(rel)) return 960;
  if (/icon\//.test(rel)) return 200;
  if (/grades\/|result\/|team\//.test(rel)) return 640;
  return 1200;
}

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(jpe?g|png)$/i.test(e.name)) out.push(p);
  }
  return out;
}

const files = [...(await walk(path.join(pub, 'images'))), ...(await walk(path.join(pub, 'video')))];
if (!files.length) {
  console.log('No images found in /public. Run `npm run images` first.');
  process.exit(0);
}

let before = 0, after = 0;
for (const file of files) {
  const rel = path.relative(pub, file).split(path.sep).join('/');
  const input = await fs.readFile(file);
  before += input.length;
  try {
    const meta = await sharp(input).metadata();
    let pipeline = sharp(input).rotate();
    if (meta.width > maxWidth(rel)) pipeline = pipeline.resize({ width: maxWidth(rel) });
    pipeline = /\.png$/i.test(file)
      ? pipeline.png({ compressionLevel: 9, palette: true, quality: 90 })
      : pipeline.jpeg({ quality: 78, mozjpeg: true, progressive: true });
    const output = await pipeline.toBuffer();
    if (output.length < input.length) {
      await fs.writeFile(file, output);
      after += output.length;
      console.log(`✓ ${rel}  ${(input.length / 1024).toFixed(0)} KB → ${(output.length / 1024).toFixed(0)} KB`);
    } else {
      after += input.length;
      console.log(`· ${rel}  already optimal`);
    }
  } catch (e) {
    after += input.length;
    console.warn(`✗ ${rel}  ${e.message}`);
  }
}
console.log(`\nTotal: ${(before / 1024 / 1024).toFixed(2)} MB → ${(after / 1024 / 1024).toFixed(2)} MB (${Math.round((1 - after / before) * 100)}% smaller)`);
