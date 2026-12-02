// Used only at build time to turn each page into static HTML that search engines can read directly.
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { Writable } from 'node:stream';
import App from './App';

export { headTags, pages, SITE_URL } from './data/seo';

export function render(url) {
  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new Writable({
      write(chunk, _enc, cb) { html += chunk.toString(); cb(); },
      final(cb) { resolve(html); cb(); },
    });
    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        onAllReady() { pipe(sink); }, // wait for lazy-loaded pages so the full content is in the HTML
        onShellError: reject,
        onError(err) { console.error(`Error rendering ${url}:`, err); },
      }
    );
  });
}
