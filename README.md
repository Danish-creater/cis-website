# City International School – React website

A React (Vite) rebuild of https://ciseducation.org with the same content and pictures, plus an AI chat assistant.

## Quick start

```bash
npm install
cp .env.example .env      # Windows: copy .env.example .env
# paste your free key into .env (see below)
npm run dev               # opens http://localhost:5173
```

## Free AI key (pick one)

| Provider | Get a key | .env settings |
|---|---|---|
| **Google Gemini** (default) | https://aistudio.google.com/apikey | `AI_PROVIDER=gemini` and `GEMINI_API_KEY=...` |
| **Groq** | https://console.groq.com/keys | `AI_PROVIDER=groq` and `GROQ_API_KEY=...` |

The key stays on the server (`server/index.js`) and is never sent to visitors' browsers.
**No key yet?** The chat still works and answers common questions from a built-in FAQ.

The chatbot's knowledge is in `server/knowledge.js`. Edit it to add fees, timings, transport and similar details.

## Images

All pictures are stored in the `public/images` and `public/video` folders and served from your own site.
To download (or re-download) them from ciseducation.org:

```bash
npm run images            # skips files you already have
npm run images -- --force # re-downloads everything
```
If a local image is missing, the site automatically falls back to the copy on ciseducation.org.

## SEO

- `npm run build` pre-renders every page to its own HTML file (`dist/about.html`, ...) with a unique title, description, canonical link, Open Graph/Twitter tags and full page content, so search engines read it without running JavaScript.
- School structured data (schema.org `School`: name, logo, address, phone, social profiles) on the home page.
- `sitemap.xml` and `robots.txt` are generated automatically at build time.
- Real 404 status for unknown URLs, `/page/` → `/page` redirects, gzip compression and long-term caching.
- `npm run optimize-images` resizes and compresses images in `/public` for faster loading.
- Page titles and descriptions are in `src/data/seo.js`.
- If the site will live on a domain other than ciseducation.org, add `VITE_SITE_URL=https://your-domain` to `.env` before building.

## Production

```bash
npm run build
npm start                 # serves the site + AI API on http://localhost:8787
```
Deploy to any Node host (Render, Railway, a VPS…). Set the same environment variables there.

## Editing content
All text, links and image paths are in `src/data/site.js`.

## What's improved over the original
- Single-page app with code-split routes, so navigation is instant and only the home page loads up front
- Lazy-loaded images with fixed sizes to stop layout jumps, and a placeholder if an image fails
- YouTube videos load only when clicked, which saves several MB on first load
- Mobile menu, accessible carousel (pause on hover, respects reduced motion), keyboard friendly
- AI assistant: key hidden on the server, rate limited (20 messages/min per IP), answer caching, 25 s timeout and FAQ fallback, so the chat never goes dead
- Error boundary keeps the header, footer and chat working if a page crashes
