import { useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'cis-chat-v1';
const greeting = {
  role: 'assistant',
  content: "Namaste! 👋 I'm the CIS Assistant. Ask me about admissions, the ALfA pedagogy, summer camp, results or our campuses.",
};
const suggestions = ['How do I apply for admission?', 'What is ALfA pedagogy?', 'Tell me about Summer Camp 2026', 'Contact details'];

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch { /* storage unavailable */ }
  return [greeting];
}

// Turns URLs, emails and phone numbers into links; everything else stays plain text (no HTML injection).
function Linkify({ text }) {
  const parts = text.split(/(https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|\+91[\d\s]{10,13}|\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (/^https?:\/\//.test(p)) return <a key={i} href={p} target="_blank" rel="noopener noreferrer">{p}</a>;
    if (/^[\w.+-]+@/.test(p)) return <a key={i} href={`mailto:${p}`}>{p}</a>;
    if (/^\+91/.test(p)) return <a key={i} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>;
    if (/^\*\*.+\*\*$/.test(p)) return <strong key={i}>{p.slice(2, -2)}</strong>;
    return p;
  });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(load);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30))); } catch { /* ignore */ }
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);

  async function send(text) {
    const q = (text ?? input).trim();
    if (!q || busy) return;
    const next = [...messages, { role: 'user', content: q }];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30000);
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.filter((m) => m !== greeting).slice(-12) }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));
      setMessages((m) => [...m, { role: 'assistant', content: data.reply || 'Sorry, something went wrong. Please call +91 91150 99992.' }]);
    } catch {
      setMessages((m) => [...m, { role: 'assistant', content: "I couldn't reach the server. Please try again, or call us at +91 91150 99992." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button className={`chat-fab ${open ? 'hidden' : ''}`} onClick={() => setOpen(true)} aria-label="Open CIS Assistant chat">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden><path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.6 3.4 6L4.5 21l4.4-2.3c1 .2 2 .3 3.1.3 5.5 0 10-3.6 10-8s-4.5-8-10-8Z" /></svg>
      </button>
      {open && (
        <div className="chat-panel" role="dialog" aria-label="CIS Assistant">
          <div className="chat-head">
            <div>
              <strong>CIS Assistant</strong>
              <small>AI-powered · may make mistakes</small>
            </div>
            <div className="chat-head-actions">
              <button onClick={() => setMessages([greeting])} aria-label="Clear chat" title="Clear chat">⟲</button>
              <button onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
            </div>
          </div>
          <div className="chat-body" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}><Linkify text={m.content} /></div>
            ))}
            {busy && <div className="msg assistant typing"><span /><span /><span /></div>}
            {messages.length <= 1 && (
              <div className="chips">
                {suggestions.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}
              </div>
            )}
            <div ref={endRef} />
          </div>
          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question…" maxLength={500} aria-label="Your message" />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Send">➤</button>
          </form>
        </div>
      )}
    </>
  );
}
