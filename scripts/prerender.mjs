/**
 * Static prerenderer for AIClinTrack.
 *
 * Pipeline:
 *   1. Build the client bundle (`vite build`) → dist/ with an index.html
 *      template containing `<!--app-head-->` and `<!--app-html-->` markers.
 *   2. Build the SSR bundle (`vite build --ssr`) → dist-ssr/entry-server.js.
 *   3. For every route in the shared SEO config, render the app to HTML and
 *      inject route-specific <head> metadata + JSON-LD (from the SAME config
 *      the client uses) and the app markup, then write dist/<route>/index.html.
 *   4. Regenerate dist/sitemap.xml from the config so it can never drift.
 *   5. Clean up the intermediate SSR bundle.
 *
 * Both the runtime (RouteHead) and this script are driven by
 * src/lib/seo/config.ts, so prerendered HTML and hydrated client stay in sync.
 */
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const distDir = resolve(root, 'dist');
const ssrDir = resolve(root, 'dist-ssr');

function run(cmd) {
  console.log(`\n$ ${cmd}`);
  execSync(cmd, { stdio: 'inherit', cwd: root });
}

/** Minimal HTML escaping for text/attribute contexts. */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escape a JSON-LD payload so it can't break out of the <script> element. */
function serializeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function buildHead(seo, helpers) {
  const { absoluteUrl, jsonLdForRoute, SITE } = helpers;
  const canonical = absoluteUrl(seo.canonicalPath);
  const ogImage = absoluteUrl(seo.ogImagePath);
  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE.name)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  ];
  for (const node of jsonLdForRoute(seo)) {
    tags.push(
      `<script type="application/ld+json" data-route-jsonld="true">${serializeJsonLd(node)}</script>`,
    );
  }
  return tags.join('\n    ');
}

function buildSitemap(paths, absoluteUrl) {
  const urls = paths
    .map((p) => `  <url>\n    <loc>${escapeHtml(absoluteUrl(p))}</loc>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function main() {
  // 1 + 2: build client then SSR bundle.
  run('vite build');
  run('vite build --ssr src/entry-server.tsx --outDir dist-ssr');

  // 3: load the SSR bundle (render + shared SEO config).
  const entry = pathToFileURL(resolve(ssrDir, 'entry-server.js')).href;
  const mod = await import(entry);
  const { render, ROUTES_SEO, SITEMAP_PATHS, getRouteSeo, absoluteUrl, jsonLdForRoute, SITE } = mod;

  const template = readFileSync(resolve(distDir, 'index.html'), 'utf-8');
  const helpers = { absoluteUrl, jsonLdForRoute, SITE };

  for (const route of ROUTES_SEO) {
    const seo = getRouteSeo(route.path);
    const appHtml = render(route.path);
    const head = buildHead(seo, helpers);

    const html = template
      .replace('<!--app-head-->', head)
      .replace('<!--app-html-->', appHtml);

    const outPath =
      route.path === '/'
        ? resolve(distDir, 'index.html')
        : resolve(distDir, `.${route.path}/index.html`);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, html);
    console.log(`✓ prerendered ${route.path} → ${outPath.replace(distDir, 'dist')}`);
  }

  // 4: regenerate sitemap from config (single source of truth).
  const sitemap = buildSitemap(SITEMAP_PATHS, absoluteUrl);
  writeFileSync(resolve(distDir, 'sitemap.xml'), sitemap);
  console.log(`✓ wrote dist/sitemap.xml (${SITEMAP_PATHS.length} urls)`);

  // 5: clean up intermediate SSR output.
  if (existsSync(ssrDir)) {
    rmSync(ssrDir, { recursive: true, force: true });
    console.log('✓ cleaned dist-ssr');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
