// Runs after `vite build`: writes a complete HTML file for every page (with its own title,
// description and content), plus sitemap.xml and robots.txt.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, headTags, pages, SITE_URL } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

async function writePage(route, file) {
  const appHtml = await render(route);
  const html = template
    .replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, headTags(route))
    .replace('<!--app-->', appHtml);
  await fs.writeFile(path.join(dist, file), html);
  console.log(`✓ ${route.padEnd(12)} → dist/${file}`);
}

for (const route of Object.keys(pages)) {
  await writePage(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
}
await writePage('/404', '404.html');

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.entries(pages)
  .map(([route, p]) => `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq || 'monthly'}</changefreq>
    <priority>${p.priority || '0.5'}</priority>
  </url>`)
  .join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);
await fs.writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log('✓ sitemap.xml and robots.txt');

await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true });
