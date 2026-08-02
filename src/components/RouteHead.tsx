import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl, getRouteSeo, jsonLdForRoute, SITE } from '@/lib/seo/config';

/**
 * Keeps document head metadata in sync during client-side navigation.
 *
 * The prerenderer injects the initial (correct) head for each route into the
 * static HTML, so crawlers and no-JS visitors always see the right tags.
 * This component only mutates the head for subsequent SPA navigations after
 * hydration, using the exact same config as the prerenderer.
 */
export default function RouteHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSeo(pathname);
    const canonical = absoluteUrl(seo.canonicalPath);
    const ogImage = absoluteUrl(seo.ogImagePath);

    document.title = seo.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', seo.description);
    setMeta('meta[name="robots"]', 'name', 'robots', seo.robots);

    setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    setMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE.name);

    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    // Canonical link
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonical);

    // JSON-LD (remove previously injected structured data, then re-add)
    document.head
      .querySelectorAll('script[data-route-jsonld="true"]')
      .forEach((node) => node.remove());
    for (const graph of jsonLdForRoute(seo)) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-route-jsonld', 'true');
      script.textContent = JSON.stringify(graph);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}
