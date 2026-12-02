// Small Express server: keeps the AI key secret, adds rate limiting + caching, and serves the built site.
import 'dotenv/config';
import express from 'express';
import compression from 'compression';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SYSTEM_PROMPT, fallbackAnswer } from './knowledge.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 8787;
const PROVIDER = (process.env.AI_PROVIDER || 'gemini').toLowerCase();

app.disable('x-powered-by');
app.use(compression()); // gzip: smaller, faster pages (a Google ranking factor)
app.use(express.json({ limit: '20kb' }));

// --- simple in-memory rate limit: 20 messages / minute / IP ---
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 20;
}

// --- tiny cache so repeated first questions don't use API quota ---
const cache = new Map();

async function askGemini(messages) {
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: messages.map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] })),
      generationConfig: { temperature: 0.4, maxOutputTokens: 400 },
    }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.map((p) => p.text).join('').trim();
}

async function askGroq(messages) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'llama-3.1-8b-instant',
      temperature: 0.4,
      max_tokens: 400,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    }),
    signal: AbortSignal.timeout(25_000),
  });
  if (!res.ok) throw new Error(`Groq ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim();
}

app.post('/api/chat', async (req, res) => {
  if (rateLimited(req.ip)) return res.status(429).json({ reply: 'You are sending messages too fast. Please wait a moment.' });

  const raw = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = raw
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 1000) }));
  // Gemini requires the conversation to start with a user turn
  while (messages.length && messages[0].role !== 'user') messages.shift();
  const last = messages.at(-1);
  if (!last || last.role !== 'user') return res.status(400).json({ reply: 'Please type a question.' });

  const key = messages.length === 1 ? last.content.toLowerCase().trim() : null;
  if (key && cache.has(key)) return res.json({ reply: cache.get(key), cached: true });

  const hasKey = PROVIDER === 'groq' ? process.env.GROQ_API_KEY : process.env.GEMINI_API_KEY;
  if (!hasKey) return res.json({ reply: fallbackAnswer(last.content), source: 'faq' });

  try {
    const reply = PROVIDER === 'groq' ? await askGroq(messages) : await askGemini(messages);
    if (!reply) throw new Error('Empty reply');
    if (key) { cache.set(key, reply); if (cache.size > 200) cache.delete(cache.keys().next().value); }
    res.json({ reply, source: PROVIDER });
  } catch (err) {
    console.error('[chat]', err.message);
    res.json({ reply: fallbackAnswer(last.content), source: 'faq' }); // never leave the visitor without an answer
  }
});

app.get('/api/health', (_req, res) => res.json({ ok: true, provider: PROVIDER }));

// Serve the production build (after `npm run build`). Every page is a pre-rendered .html file.
const dist = path.join(__dirname, '..', 'dist');

// /about/ → /about (one URL per page, so Google doesn't see duplicates)
app.use((req, res, next) => {
  if (req.path.length > 1 && req.path.endsWith('/')) {
    return res.redirect(301, req.path.slice(0, -1) + req.url.slice(req.path.length));
  }
  next();
});
app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
app.use(['/images', '/video'], (req, res, next) => { res.set('Cache-Control', 'public, max-age=2592000'); next(); });
app.use(express.static(dist, { extensions: ['html'], maxAge: '10m' }));

// Unknown URLs get a real 404 status (so they are not indexed as duplicate pages)
app.use((req, res) => {
  const notFound = path.join(dist, '404.html');
  if (fs.existsSync(notFound)) res.status(404).sendFile(notFound);
  else res.status(404).send('Not found. Run `npm run build` first to create the production site.');
});

app.listen(PORT, () => console.log(`CIS server on http://localhost:${PORT} (AI: ${PROVIDER})`));
