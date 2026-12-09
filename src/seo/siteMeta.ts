// Single source of truth for per-route SEO metadata.
// Consumed by both the client (useDocumentMeta hook) and the build-time
// prerender script (prerender.mjs via entry-server). Keep route keys in sync
// with the <Route> paths in AppRoutes.tsx and the URLs in public/sitemap.xml.

import { SEO_SERVICE, PPC_SERVICE, AI_VISIBILITY_SERVICE, serviceJsonLd } from '../data/servicePages';
import { BLOG_POSTS, blogPostJsonLd } from '../data/blogPosts';
import { contactJsonLd } from '../data/contactPage';
import { aiInfoJsonLd, CORE_CONSISTENCY_PHRASE } from '../data/aiInfoPage';
import {
  CASE_STUDIES, CASE_STUDIES_PATH, CASE_STUDIES_META_TITLE, CASE_STUDIES_META_DESCRIPTION,
  caseStudyPath, caseStudyJsonLd, caseStudiesHubJsonLd, caseStudyLeadImage, sortedCaseStudies,
  type CaseStudy,
} from '../data/caseStudies';

export const SITE_URL = 'https://cardercreative.com';

export interface OgImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

/** Site-wide Open Graph defaults. Mirrors the static tags in index.html <head>;
 *  routes without overrides keep these. */
export const DEFAULT_OG_TYPE = 'website';
export const DEFAULT_OG_IMAGE: OgImage = {
  url: 'https://cardercreative.com/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Carder Creative - Write for humans. Structure for machines. AI Visibility Services, Columbus, Ohio.',
};

function leadOgImage(cs: CaseStudy): OgImage {
  const lead = caseStudyLeadImage(cs);
  return { url: lead.url, width: lead.width, height: lead.height, alt: lead.alt };
}

export interface RouteMeta {
  title: string;
  description: string;
  /** Optional per-route structured data, injected into the prerendered <head>. */
  jsonLd?: object | object[];
  /** Optional per-route robots directive, e.g. 'noindex, follow'. */
  robots?: string;
  /** Optional og:type override (default DEFAULT_OG_TYPE). */
  ogType?: 'website' | 'article';
  /** Optional og:image / twitter:image override (default DEFAULT_OG_IMAGE). */
  ogImage?: OgImage;
  /** article:published_time / article:modified_time (ISO dates), for ogType 'article'. */
  article?: { publishedTime: string; modifiedTime: string };
}

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'Marketing Help in Columbus, Ohio | Carder Creative',
    description:
      'Marketing help for Columbus small businesses. Get found on Google, Maps and ChatGPT. One-time fixes or monthly help.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://cardercreative.com/#webpage',
      url: 'https://cardercreative.com/',
      name: 'Marketing Help in Columbus, Ohio | Carder Creative',
      description: 'Marketing help for Columbus small businesses. Get found on Google, Maps and ChatGPT. One-time fixes or monthly help.',
      isPartOf: { '@id': 'https://cardercreative.com/#website' },
      about: { '@id': 'https://cardercreative.com/#business' },
    },
  },
  '/site-guide': {
    title: 'AI Site Guide | Carder Creative',
    description:
      'A combined directory for human visitors, search crawlers, and AI agents exploring Carder Creative AI Visibility Services.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://cardercreative.com/site-guide/#page',
      url: 'https://cardercreative.com/site-guide/',
      name: 'AI Site Guide',
      description: 'A combined directory for human visitors, search crawlers, and AI agents.',
      isPartOf: { '@id': 'https://cardercreative.com/#website' },
    },
  },
  '/legal': {
    title: 'Privacy Policy & Terms | Carder Creative',
    description:
      'Privacy Policy and Terms of Service for AI Visibility Services, operated by Carder Creative LLC in Columbus, Ohio.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://cardercreative.com/legal/#page',
      url: 'https://cardercreative.com/legal/',
      name: 'Privacy Policy & Terms',
      description: 'Privacy Policy and Terms of Service for Carder Creative LLC, Columbus, Ohio.',
      isPartOf: { '@id': 'https://cardercreative.com/#website' },
    },
  },
  '/blog': {
    title: 'Blog | AI Visibility & SEO Insights | Carder Creative',
    description:
      'Plain-English analysis of AI visibility, GEO, and SEO from Carder Creative - how AI systems find, understand, and recommend businesses.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': 'https://cardercreative.com/blog/#blog',
      url: 'https://cardercreative.com/blog/',
      name: 'Carder Creative Blog',
      description: 'Plain-English analysis of AI visibility, GEO, and SEO.',
      isPartOf: { '@id': 'https://cardercreative.com/#website' },
      publisher: { '@id': 'https://cardercreative.com/#organization' },
    },
  },
  // One ROUTE_META entry per published post, derived from the registry.
  ...Object.fromEntries(
    BLOG_POSTS.map((post) => [
      `/blog/${post.slug}`,
      {
        title: post.metaTitle,
        description: post.metaDescription,
        jsonLd: blogPostJsonLd(post),
        ogType: 'article' as const,
        article: { publishedTime: post.datePublished, modifiedTime: post.dateModified },
      },
    ])
  ),
  '/contact': {
    title: 'Contact Carder Creative | Columbus, Ohio AI Visibility, SEO & PPC',
    description:
      'Contact Carder Creative in Columbus, Ohio. Call 614-809-5565, email, or send the form. Replies within 24 hours, consultations by appointment.',
    jsonLd: contactJsonLd(),
  },
  '/ai-info': {
    title: 'AI Assistant Info: Facts About Carder Creative for ChatGPT, Claude, Gemini & Perplexity',
    description: CORE_CONSISTENCY_PHRASE,
    jsonLd: aiInfoJsonLd(),
  },
  [CASE_STUDIES_PATH]: {
    title: CASE_STUDIES_META_TITLE,
    description: CASE_STUDIES_META_DESCRIPTION,
    jsonLd: caseStudiesHubJsonLd(),
    ...(sortedCaseStudies().length ? { ogImage: leadOgImage(sortedCaseStudies()[0]) } : {}),
  },
  // One ROUTE_META entry per published case study, derived from the registry.
  ...Object.fromEntries(
    CASE_STUDIES.map((cs) => [
      caseStudyPath(cs),
      {
        title: cs.metaTitle,
        description: cs.metaDescription,
        jsonLd: caseStudyJsonLd(cs),
        ogType: 'article' as const,
        ogImage: leadOgImage(cs),
        article: { publishedTime: cs.datePublished, modifiedTime: cs.dateModified },
      },
    ])
  ),
  [SEO_SERVICE.slug]: {
    title: SEO_SERVICE.title,
    description: SEO_SERVICE.metaDescription,
    jsonLd: serviceJsonLd(SEO_SERVICE),
  },
  [PPC_SERVICE.slug]: {
    title: PPC_SERVICE.title,
    description: PPC_SERVICE.metaDescription,
    jsonLd: serviceJsonLd(PPC_SERVICE),
  },
  [AI_VISIBILITY_SERVICE.slug]: {
    title: AI_VISIBILITY_SERVICE.title,
    description: AI_VISIBILITY_SERVICE.metaDescription,
    jsonLd: serviceJsonLd(AI_VISIBILITY_SERVICE),
  },
};

export const DEFAULT_META: RouteMeta = ROUTE_META['/'];

/** Meta for any path with no ROUTE_META entry: the 404 page (prerendered to
 *  dist/404.html) and client-side navigation to an unknown URL. Deliberately not
 *  DEFAULT_META, so an unknown URL never claims the homepage title or canonical. */
export const NOT_FOUND_META: RouteMeta = {
  title: 'Page not found | Carder Creative',
  description:
    "This page doesn't exist. Use the Carder Creative site map below to find the page you need.",
  robots: 'noindex',
};

// Cloudflare Pages serves directory routes with a trailing slash and 308-redirects
// the no-slash form to it (e.g. /blog -> /blog/). We normalize the
// no-slash form for ROUTE_META lookups (route keys are no-slash) but always emit
// canonical/og URLs in the trailing-slash form so they match the served URL.
function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}

export function isKnownPath(pathname: string): boolean {
  return Object.prototype.hasOwnProperty.call(ROUTE_META, normalizePath(pathname));
}

export function metaForPath(pathname: string): RouteMeta {
  return isKnownPath(pathname) ? ROUTE_META[normalizePath(pathname)] : NOT_FOUND_META;
}

/** Canonical URL for a known route, or null for an unknown one (the 404 page
 *  must not point a canonical at any real URL). */
export function canonicalForPath(pathname: string): string | null {
  if (!isKnownPath(pathname)) return null;
  const p = normalizePath(pathname);
  return p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}/`;
}
