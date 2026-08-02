# AIClinTrack — Marketing Website

Marketing and SEO front end for **AIClinTrack**, a clinical trial management
platform for sponsors and CROs. Built with React 19, TypeScript and Vite, with
static prerendering so every marketing route ships crawlable, indexable HTML.

- **Canonical production domain:** https://aiclintrack.com
- **Hosting:** Hostinger (Apache) — see [public/.htaccess](public/.htaccess)
- **Contact:** info@aiclintrack.com

---

## Requirements

- Node.js 20.19+ or 22.12+ (Vite requirement)
- npm

> If the global npm cache is not writable on your machine, install with a
> project-local cache: `npm install --cache "$PWD/.npm-cache"`.

## Local development

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:5173/.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server (SPA mode). |
| `npm run build` | Type-check and build the client bundle only. |
| `npm run typecheck` | Type-check without emitting. |
| `npm run prerender` | Build client + SSR bundles and prerender every route to static HTML. |
| `npm run build:static` | **Production build:** type-check, then run the full prerender pipeline. |
| `npm run lint` | Run ESLint. |
| `npm run preview` | Preview the built `dist/` locally. |

### Production build

Always use the static build for production so search engines receive fully
rendered HTML:

```bash
npm run build:static
```

This produces `dist/` with one prerendered `index.html` per route
(`/`, `/ctms`, `/etmf`, `/edc`, `/iwrs`, `/demo`, `/contact`), plus
`robots.txt` and a config-generated `sitemap.xml`.

## SEO architecture

- **Single source of truth:** [src/lib/seo/config.ts](src/lib/seo/config.ts)
  defines per-route titles, descriptions, canonicals, robots directives, Open
  Graph/Twitter data, breadcrumbs, FAQs and JSON-LD builders.
- **Runtime updates:** [src/components/RouteHead.tsx](src/components/RouteHead.tsx)
  keeps the `<head>` in sync during client-side navigation, driven by the same
  config.
- **Prerendering:** [scripts/prerender.mjs](scripts/prerender.mjs) renders each
  route with `StaticRouter` and injects the head metadata + JSON-LD (from the
  shared config) into the `<!--app-head-->` / `<!--app-html-->` markers in
  [index.html](index.html). Client and static HTML therefore never drift.
- **Structured data:** Organization, WebSite and SoftwareApplication schema on
  the home page; BreadcrumbList on inner pages; FAQPage on CTMS and eTMF (the
  visible FAQ copy matches the JSON-LD exactly).

### robots.txt and sitemap.xml

- [public/robots.txt](public/robots.txt) allows all and references the sitemap.
- `sitemap.xml` is committed at [public/sitemap.xml](public/sitemap.xml) and is
  also regenerated into `dist/` from `SITEMAP_PATHS` during prerender, so it can
  never fall out of sync with the route config.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_ENDPOINT` | Optional. HTTPS endpoint that receives demo/contact lead submissions. If unset, the forms fall back to a `mailto:info@aiclintrack.com` link. |

Define these in a `.env` / `.env.production` file (git-ignored). See
[src/vite-env.d.ts](src/vite-env.d.ts) for the typed contract.

## Deployment (Hostinger / Apache)

1. Run `npm run build:static`.
2. Upload the contents of `dist/` to the Apache document root.
3. [public/.htaccess](public/.htaccess) (copied into `dist/`) provides
   compression, caching, security headers and an SPA fallback. Prerendered
   routes live in their own directories, so Apache's `DirectoryIndex` serves the
   correct static HTML on hard refresh; only genuinely unknown paths fall back
   to the SPA 404 route.

### Staging / preview hosts

To keep non-production deploys out of search results, uncomment the
`X-Robots-Tag "noindex, nofollow"` block at the bottom of
[public/.htaccess](public/.htaccess) **on staging only**. It must remain
commented out in production.

## Post-deploy: Google Search Console

1. Verify the `https://aiclintrack.com` property.
2. Submit `https://aiclintrack.com/sitemap.xml`.
3. Use URL Inspection on the key routes (`/`, `/ctms`, `/etmf`) and request
   indexing.

## Claim accuracy

Product copy distinguishes shipped capabilities (CTMS, eTMF foundation) from
**evolving** capabilities (EDC, IWRS) and clearly labels AI/analytics features
as roadmap items. Compliance language uses readiness-aligned wording rather than
certification claims. Keep this discipline when editing marketing copy.
