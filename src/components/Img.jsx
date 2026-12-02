import { useState } from 'react';
import { img, remoteImg } from '../data/site';

// Lazy-loaded image. Loads from the local /public folder first; if that file is missing it
// tries the original on ciseducation.org, and if that fails too it shows a soft placeholder.
export default function Img({ src, alt = '', eager = false, className = '', ...rest }) {
  const [attempt, setAttempt] = useState(0); // 0 = local, 1 = remote, 2 = failed
  if (attempt >= 2) return <div className={`img-fallback ${className}`} role="img" aria-label={alt} />;
  return (
    <img
      src={attempt === 0 ? img(src) : remoteImg(src)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : undefined}
      onError={() => setAttempt((a) => a + 1)}
      className={className}
      {...rest}
    />
  );
}
