import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { slides, contact } from '../data/site';
import Img from './Img';

export default function HeroSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n) => setI((n + slides.length) % slides.length), []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-roledescription="carousel">
      {slides.map((s, idx) => (
        <div key={s.image} className={`slide ${idx === i ? 'active' : ''}`} aria-hidden={idx !== i}>
          <Img src={s.image} alt={`Students at City International School, Lucknow – ${s.title.toLowerCase()}`} eager={idx === 0} width="2500" height="898" />
        </div>
      ))}
      <div className="hero-box container">
        <div className="hero-card">
          <h1 className="hero-eyebrow">City International School, Lucknow</h1>
          <p key={i} className="hero-title">{slides[i].title}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={contact.admitUrl} target="_blank" rel="noopener noreferrer">ADMISSION</a>
            <Link className="btn btn-light" to="/careers">CAREER</Link>
          </div>
        </div>
      </div>
      <button className="hero-arrow prev" onClick={() => go(i - 1)} aria-label="Previous slide">‹</button>
      <button className="hero-arrow next" onClick={() => go(i + 1)} aria-label="Next slide">›</button>
      <div className="hero-dots">
        {slides.map((s, idx) => (
          <button key={s.image} className={idx === i ? 'on' : ''} onClick={() => go(idx)} aria-label={`Go to slide ${idx + 1}`} />
        ))}
      </div>
    </section>
  );
}
