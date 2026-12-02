import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo, SITE_URL } from '../data/seo';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

// Keeps the title, description, canonical link and social tags in sync when visitors move between pages.
// (Search engines get the same tags in the pre-rendered HTML.)
export default function SeoManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = getSeo(pathname);
    const url = SITE_URL + pathname;
    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (seo.noindex) {
      canonical?.remove();
      setMeta('name', 'robots', 'noindex, follow');
    } else {
      document.head.querySelector('meta[name="robots"]')?.remove();
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = url;
    }
  }, [pathname]);
  return null;
}
