import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.tsx';

/**
 * Server entry used by the prerenderer. Renders the app for a given URL to an
 * HTML string. Route metadata/JSON-LD is injected separately by the prerender
 * script from the shared SEO config, so this only needs the app markup.
 */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}

// Re-export the SEO config so the prerender script has a single import surface.
// eslint-disable-next-line react-refresh/only-export-components
export * from './lib/seo/config';
