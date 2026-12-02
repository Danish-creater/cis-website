// Downloads every image the website uses from ciseducation.org into the /public folder,
// so the site serves them locally. Safe to run again: files already downloaded are skipped.
// Usage: npm run images        (add --force to re-download everything)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SOURCE = 'https://ciseducation.org';
const force = process.argv.includes('--force');

// Find every "images/..." or "video/..." path mentioned in the source code
async function walk(dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(jsx?|html)$/.test(entry.name)) out.push(p);
  }
  return out;
}
const sources = [...(await walk(path.join(root, 'src'))), path.join(root, 'index.html')];
const files = new Set();
for (const f of sources) {
  const text = await fs.readFile(f, 'utf8');
  for (const m of text.matchAll(/["'/]((?:images|video)\/[^"'\s)]+\.(?:jpe?g|png|webp|gif|svg))/gi)) files.add(m[1]);
}

const exists = (p) => fs.access(p).then(() => true, () => false);
let done = 0, skipped = 0;
const failed = [];

async function download(file) {
  const out = path.join(root, 'public', ...file.split('/'));
  if (!force && (await exists(out))) { skipped++; return; }
  try {
    const res = await fetch(`${SOURCE}/${file}`, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, Buffer.from(await res.arrayBuffer()));
    done++;
    console.log('✓', file);
  } catch (e) {
    failed.push(file);
    console.warn('✗', file, '-', e.message);
  }
}

// 5 downloads at a time
const queue = [...files];
await Promise.all(Array.from({ length: 5 }, async () => { while (queue.length) await download(queue.shift()); }));

console.log(`\nImages: ${files.size} total · ${done} downloaded · ${skipped} already there · ${failed.length} failed`);
console.log(`Saved in: ${path.join(root, 'public')}`);
if (failed.length) console.log('Failed ones will still show from ciseducation.org. Run `npm run images` again to retry.');
