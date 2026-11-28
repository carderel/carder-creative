// Single source of truth for case studies AND their structured data.
// Pure data (no React) so src/seo/siteMeta.ts can import it without pulling in
// component code. To publish a new case study: add the .md file to
// src/content/case-studies/, import it with ?raw, put its screenshots in
// public/case-studies/<slug>/, and append an entry here. Route meta, the
// prerender route list, the /case-studies/ hub cards, sitemap.xml and llms.txt
// are all derived from this array at build time.
//
// The markdown is the approved copy, word for word, minus the byline line (the
// page header renders `byline`). Two extra line types mark where the page
// inserts non-text blocks between markdown chunks:
//   ::figure <key>   a screenshot from `figures`
//   ::chart <key>    an inline-SVG/HTML chart (see src/components/CaseStudyCharts.tsx)

import steelBoxDirectMd from '../content/case-studies/steel-box-direct.md?raw';

const SITE_URL = 'https://cardercreative.com'; // hardcoded to avoid a circular import with siteMeta.ts

export const CASE_STUDIES_PATH = '/case-studies';
export const CASE_STUDIES_TITLE = 'Case Studies';
export const CASE_STUDIES_LEAD = 'Real projects, real numbers.';

export interface CaseStudyFigure {
  src: string; // site-relative path under public/
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  slug: string; // e.g. 'steel-box-direct' (no slashes)
  /** Short name shown on the hub card and as the last breadcrumb. */
  name: string;
  title: string; // display title (matches the markdown H1)
  /** One-line summary on the hub card. */
  summary: string;
  /** 2 or 3 headline numbers on the hub card, taken from the copy. */
  stats: { value: string; label: string }[];
  metaTitle: string; // <title> tag (~60 chars max)
  metaDescription: string; // meta description (~155 chars max)
  datePublished: string; // ISO date
  dateModified: string; // ISO date
  author: string;
  byline: string;
  /** Figure key used as the Article image (and og-style preview). */
  leadFigure: string;
  figures: Record<string, CaseStudyFigure>;
  markdown: string;
}

const SBD_IMG = '/case-studies/steel-box-direct';

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'steel-box-direct',
    name: 'Steel Box Direct',
    title: 'Case Study: How a New Domain Won Google and AI Visibility With Zero Ad Spend',
    summary: 'A shipping container site on a new domain went from 0 to 114 Google clicks a month in 5 months, with leads from ChatGPT and $0 on ads.',
    stats: [
      { value: '14 to 91', label: 'Pages' },
      { value: '21,292', label: 'Google impressions (Nov 1 to 25)' },
      { value: '$0', label: 'Ad spend' },
    ],
    metaTitle: 'Case Study: Google & AI Visibility, $0 Ads | Carder Creative',
    metaDescription:
      'Steel Box Direct launched on a new domain with no ad budget. Six months later, Google shows it over 20,000 times a month and leads arrive from ChatGPT.',
    datePublished: '2026-11-27',
    dateModified: '2026-11-27',
    author: 'Eli Carder',
    byline: 'Published November 27, 2026 · Eli Carder',
    leadFigure: 'homepage',
    figures: {
      homepage: {
        src: `${SBD_IMG}/01-homepage-desktop.webp`,
        width: 1200,
        height: 750,
        alt: 'Steel Box Direct homepage on desktop: yellow page with the headline "Shipping & storage containers that actually show up", a navy 40ft container and a Get a Quote button.',
        caption: 'Steel Box Direct homepage, November 2026',
      },
      city: {
        src: `${SBD_IMG}/03-city-page-cincinnati.webp`,
        width: 1200,
        height: 750,
        alt: 'Steel Box Direct Cincinnati city page with breadcrumbs, the headline "Shipping & storage containers in Cincinnati" and a short local delivery answer.',
        caption: 'Cincinnati city page, November 2026',
      },
      product: {
        src: `${SBD_IMG}/04-product-20ft-3d-viewer.webp`,
        width: 1200,
        height: 750,
        alt: 'Steel Box Direct 20ft standard container product page showing an interactive 3D model in exploded view, with Explode View, Open Doors and Hotspots controls.',
        caption: '20ft container product page with the 3D viewer, November 2026',
      },
      parts: {
        src: `${SBD_IMG}/08-parts-cutaway.webp`,
        width: 1200,
        height: 750,
        alt: 'Steel Box Direct interactive parts guide: a red container cutaway with numbered parts, a Corner Castings explanation panel and a list of 11 parts to pick from.',
        caption: 'Interactive parts guide, November 2026',
      },
      reference: {
        src: `${SBD_IMG}/09-container-reference-hub.webp`,
        width: 1200,
        height: 750,
        alt: 'Steel Box Direct container reference hub with the headline "The container reference", links to dimensions and specs, markings and ISO codes, and lifecycle and condition.',
        caption: 'Container reference hub, November 2026',
      },
    },
    markdown: steelBoxDirectMd,
  },
];

export function caseStudyPath(cs: CaseStudy): string {
  return `${CASE_STUDIES_PATH}/${cs.slug}`;
}

export function caseStudyUrl(cs: CaseStudy): string {
  return `${SITE_URL}${caseStudyPath(cs)}/`;
}

export const CASE_STUDY_ROUTES: string[] = CASE_STUDIES.map(caseStudyPath);

/** Newest first, for the hub, sitemap and llms.txt. */
export function sortedCaseStudies(): CaseStudy[] {
  return [...CASE_STUDIES].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

const HUB_URL = `${SITE_URL}${CASE_STUDIES_PATH}/`;

function breadcrumb(id: string, items: { name: string; url: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// [Article, BreadcrumbList] for one case study. Publisher references the global
// Organization node (@id) defined in index.html.
export function caseStudyJsonLd(cs: CaseStudy): object[] {
  const url = caseStudyUrl(cs);
  const lead = cs.figures[cs.leadFigure];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: cs.title,
      description: cs.metaDescription,
      url,
      image: `${SITE_URL}${lead.src}`,
      datePublished: cs.datePublished,
      dateModified: cs.dateModified,
      author: { '@type': 'Person', name: cs.author },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    breadcrumb(`${url}#breadcrumb`, [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: CASE_STUDIES_TITLE, url: HUB_URL },
      { name: cs.name, url },
    ]),
  ];
}

// [CollectionPage, BreadcrumbList] for the /case-studies/ hub.
export function caseStudiesHubJsonLd(): object[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${HUB_URL}#page`,
      url: HUB_URL,
      name: CASE_STUDIES_TITLE,
      description: CASE_STUDIES_LEAD,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      hasPart: sortedCaseStudies().map((cs) => ({ '@id': `${caseStudyUrl(cs)}#article` })),
    },
    breadcrumb(`${HUB_URL}#breadcrumb`, [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: CASE_STUDIES_TITLE, url: HUB_URL },
    ]),
  ];
}
