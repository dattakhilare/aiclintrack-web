/**
 * Centralised SEO configuration for AIClinTrack.
 *
 * This module is the single source of truth for route metadata and
 * structured data. It is consumed by:
 *   - `RouteHead` (client-side head updates during SPA navigation), and
 *   - `scripts/prerender.mjs` (static HTML head + JSON-LD injection).
 *
 * Keeping both consumers driven by the same config guarantees the
 * prerendered HTML and the hydrated client stay in sync.
 */

export const SITE = {
  name: 'AIClinTrack',
  /** Canonical production origin. Never a staging URL. */
  origin: 'https://aiclintrack.com',
  description:
    'Clinical trial management software for sponsors and CROs. AIClinTrack unifies CTMS and eTMF workflows with compliance-ready controls and audit-ready activity history.',
  /** Production-accessible absolute logo used for Organization schema and OG fallback. */
  logoPath: '/logo.png',
  /** Verified business contact email (sourced from the repository footer). */
  contactEmail: 'info@aiclintrack.com',
} as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  /** Canonical path relative to the origin, e.g. "/ctms". */
  canonicalPath: string;
  robots: string;
  ogType: 'website' | 'article';
  ogImagePath: string;
  /** Breadcrumb trail (excluding schema wrapper); home is implicit. */
  breadcrumbs?: { name: string; path: string }[];
  /** FAQ entries that MUST also be rendered visibly on the page. */
  faqs?: FaqItem[];
  /** Whether to attach Organization + SoftwareApplication + WebSite schema. */
  includeOrganizationSchema?: boolean;
}

const DEFAULT_OG_IMAGE = '/logo.png';

/** FAQs for the CTMS landing page — must match the rendered FAQ section. */
export const CTMS_FAQS: FaqItem[] = [
  {
    question: 'What is a Clinical Trial Management System (CTMS)?',
    answer:
      'A CTMS is software that helps sponsors and CROs plan, manage and oversee clinical trials — covering study setup, site management, monitoring oversight, milestones and activity history in one place.',
  },
  {
    question: 'Who is AIClinTrack CTMS built for?',
    answer:
      'It is designed for sponsors, CROs and clinical operations teams that need centralised oversight of study startup, sites and monitoring across single-country and multi-country trials.',
  },
  {
    question: 'Does the CTMS support risk-based monitoring?',
    answer:
      'Risk-based quality management is available as an RBQM Center within the CTMS. It supports monitoring oversight, KRIs, quality tolerance limits and risk signals as part of the platform rather than as a separate released product.',
  },
  {
    question: 'Does AIClinTrack include a QMS?',
    answer:
      'Yes. Quality management (QMS) workflows are built into the CTMS, including controlled document and SOP management, CAPA and deviation tracking, and audit and inspection readiness — connected to the same audit-ready activity history.',
  },
  {
    question: 'How does AIClinTrack support compliance?',
    answer:
      'The CTMS provides compliance-ready controls, role-based access and audit-ready activity history, using 21 CFR Part 11 readiness-aligned and audit-ready workflows.',
  },
];

/** FAQs for the eTMF landing page — must match the rendered FAQ section. */
export const ETMF_FAQS: FaqItem[] = [
  {
    question: 'What is an electronic Trial Master File (eTMF)?',
    answer:
      'An eTMF is a structured system for organising, versioning and controlling the essential documents that demonstrate a clinical trial was conducted according to good clinical practice.',
  },
  {
    question: 'What does the AIClinTrack eTMF foundation cover?',
    answer:
      'It covers structured document organisation, document version history, access control, a document QC workflow, study and site document context, and audit-ready activity records.',
  },
  {
    question: 'Does the eTMF guarantee inspection readiness?',
    answer:
      'No software can guarantee inspection outcomes. AIClinTrack provides readiness-oriented oversight and audit-ready records that support your inspection-preparation processes.',
  },
  {
    question: 'Is the eTMF suitable for both sponsors and CROs?',
    answer:
      'Yes. The eTMF foundation supports sponsors and CROs that need organised, version-controlled clinical trial documents with role-based access.',
  },
];

/**
 * Route metadata map. Every crawlable route has unique metadata.
 * Order here also drives navigation and sitemap generation helpers.
 */
export const ROUTES_SEO: RouteSeo[] = [
  {
    path: '/',
    title: 'Clinical Trial Management Software for Sponsors and CROs | AIClinTrack',
    description:
      'AIClinTrack is clinical trial management software for sponsors and CROs. Manage study setup, sites, monitoring and trial master file documents with compliance-ready controls.',
    canonicalPath: '/',
    robots: 'index, follow',
    ogType: 'website',
    ogImagePath: DEFAULT_OG_IMAGE,
    includeOrganizationSchema: true,
  },
  {
    path: '/ctms',
    title: 'Clinical Trial Management System (CTMS) | AIClinTrack',
    description:
      'Manage study setup, sites, monitoring, milestones and clinical oversight with AIClinTrack’s CTMS for sponsors and CROs — with built-in RBQM and QMS.',
    canonicalPath: '/ctms',
    robots: 'index, follow',
    ogType: 'website',
    ogImagePath: '/preview_ctms.jpg',
    breadcrumbs: [{ name: 'CTMS', path: '/ctms' }],
    faqs: CTMS_FAQS,
  },
  {
    path: '/etmf',
    title: 'Electronic Trial Master File (eTMF) Software | AIClinTrack',
    description:
      'Organize clinical trial documents, version history and quality workflows with AIClinTrack’s eTMF foundation for sponsors and CROs.',
    canonicalPath: '/etmf',
    robots: 'index, follow',
    ogType: 'website',
    ogImagePath: '/preview_etmf.jpg',
    breadcrumbs: [{ name: 'eTMF', path: '/etmf' }],
    faqs: ETMF_FAQS,
  },
  {
    path: '/edc',
    title: 'Electronic Data Capture (EDC) — Evolving Capability | AIClinTrack',
    description:
      'AIClinTrack’s Electronic Data Capture (EDC) is an evolving capability in active development. Explore the roadmap for eCRF design and subject data capture.',
    canonicalPath: '/edc',
    robots: 'index, follow',
    ogType: 'website',
    ogImagePath: '/preview_edc.jpg',
    breadcrumbs: [{ name: 'EDC', path: '/edc' }],
  },
  {
    path: '/iwrs',
    title: 'IWRS / RTSM — Evolving Capability | AIClinTrack',
    description:
      'AIClinTrack’s IWRS (randomization and trial supply management) is an evolving capability in active development. Explore the roadmap for randomization and supply tracking.',
    canonicalPath: '/iwrs',
    robots: 'index, follow',
    ogType: 'website',
    ogImagePath: '/preview_iwrs.jpg',
    breadcrumbs: [{ name: 'IWRS', path: '/iwrs' }],
  },
  {
    path: '/demo',
    title: 'Request a Demo | AIClinTrack',
    description:
      'Request an AIClinTrack demo. See how sponsors and CROs manage study setup, sites, monitoring and trial documents with our CTMS and eTMF foundation.',
    canonicalPath: '/demo',
    robots: 'index, follow',
    ogType: 'website',
    ogImagePath: DEFAULT_OG_IMAGE,
    breadcrumbs: [{ name: 'Request a Demo', path: '/demo' }],
  },
  {
    path: '/contact',
    title: 'Contact AIClinTrack | Clinical Trial Software Enquiries',
    description:
      'Contact the AIClinTrack team with questions about our clinical trial management software, CTMS, eTMF foundation and evolving capabilities.',
    canonicalPath: '/contact',
    robots: 'index, follow',
    ogType: 'website',
    ogImagePath: DEFAULT_OG_IMAGE,
    breadcrumbs: [{ name: 'Contact', path: '/contact' }],
  },
];

/** Routes included in the production sitemap (canonical, indexable). */
export const SITEMAP_PATHS = ROUTES_SEO.filter((r) => r.robots.includes('index')).map(
  (r) => r.canonicalPath,
);

const NOT_FOUND_SEO: RouteSeo = {
  path: '*',
  title: 'Page Not Found | AIClinTrack',
  description:
    'The page you are looking for could not be found. Explore AIClinTrack’s CTMS and eTMF foundation for sponsors and CROs.',
  canonicalPath: '/404',
  robots: 'noindex, follow',
  ogType: 'website',
  ogImagePath: DEFAULT_OG_IMAGE,
};

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return ROUTES_SEO.find((r) => r.path === normalized) ?? NOT_FOUND_SEO;
}

export function absoluteUrl(pathOrPath: string): string {
  if (pathOrPath.startsWith('http')) return pathOrPath;
  return `${SITE.origin}${pathOrPath === '/' ? '/' : pathOrPath}`;
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders                                                    */
/* ------------------------------------------------------------------ */

type JsonLd = Record<string, unknown>;

export function organizationJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.origin,
    logo: absoluteUrl(SITE.logoPath),
    description: SITE.description,
    email: SITE.contactEmail,
    telephone: '+91-98345-39070',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE.contactEmail,
      telephone: '+91-98345-39070',
      areaServed: 'Worldwide',
    },
  };
}

export function webSiteJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    url: SITE.origin,
  };
}

export function softwareApplicationJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${SITE.name} Clinical Trial Management Software`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: SITE.description,
    url: SITE.origin,
    brand: { '@type': 'Brand', name: SITE.name },
    provider: { '@type': 'Organization', name: SITE.name, url: SITE.origin },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLd {
  const list = [{ name: 'Home', path: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: list.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: FaqItem[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}

/** Assemble the complete JSON-LD graph for a given route. */
export function jsonLdForRoute(seo: RouteSeo): JsonLd[] {
  const graph: JsonLd[] = [];
  if (seo.includeOrganizationSchema) {
    graph.push(organizationJsonLd(), webSiteJsonLd(), softwareApplicationJsonLd());
  }
  if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
    graph.push(breadcrumbJsonLd(seo.breadcrumbs));
  }
  if (seo.faqs && seo.faqs.length > 0) {
    graph.push(faqJsonLd(seo.faqs));
  }
  return graph;
}
