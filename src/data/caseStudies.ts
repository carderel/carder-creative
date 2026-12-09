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

/** Hub intro paragraphs. The first one doubles as the CollectionPage description. */
export const CASE_STUDIES_INTRO: string[] = [
  'Each case study shows a real project with real numbers. You see what the site looked like at the start, what we changed, and what happened in Google and in AI tools like ChatGPT and Gemini.',
  'The numbers come from Google Search Console and Google Analytics. Every figure shows its date range, so you can see how long the results took.',
  'If your business does not show up on Google, Google Maps or ChatGPT, these studies show the steps we would take for you. Start with Steel Box Direct: a new shipping container website that went from 4 to 19,353 Google impressions a month between May and October 2026, with $0 spent on ads.',
];
export const CASE_STUDIES_DISCLOSURE = 'Disclosure: Eli Carder, who runs Carder Creative, owns Steel Box Direct.';
export const CASE_STUDIES_META_TITLE = 'SEO & AI Visibility Case Studies, Columbus OH | Carder Creative';
export const CASE_STUDIES_META_DESCRIPTION =
  'Real results from Carder Creative in Columbus, Ohio. See how a new website got found on Google and recommended by ChatGPT with $0 spent on ads.';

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
  /** Hub card heading (sentence case, no "Case Study:" prefix). */
  cardTitle: string;
  /** One-line summary on the hub card. */
  summary: string;
  /** 2 or 3 headline numbers on the hub card, taken from the copy. */
  stats: { value: string; label: string }[];
  metaTitle: string; // <title> tag (~60 chars max)
  metaDescription: string; // meta description (~155 chars max)
  /** One-line summary for llms.txt. */
  llmsSummary: string;
  datePublished: string; // ISO date
  dateModified: string; // ISO date
  author: string;
  byline: string;
  /** Figure key used as the hub card image, the Article image and og:image. */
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
    cardTitle: 'A new website, 19,353 Google impressions a month, $0 on ads',
    summary: 'A shipping container site on a new domain went from 0 to 114 Google clicks a month in 5 months, with leads from ChatGPT and $0 on ads.',
    stats: [
      { value: '114', label: 'Google clicks, Oct 2026' },
      { value: '19,353', label: 'Google impressions, Oct 2026' },
      { value: '$0', label: 'Spent on ads, May to Nov 2026' },
    ],
    metaTitle: 'SEO Case Study: New Site to 21K Google Views, $0 Ads',
    metaDescription:
      'Steel Box Direct launched on a new domain with no ad budget. Six months later, Google shows it over 20,000 times a month and leads arrive from ChatGPT.',
    llmsSummary: 'A new shipping container site went from 4 to 19,353 Google impressions a month (May to Oct 2026) with $0 on ads.',
    datePublished: '2026-11-27',
    dateModified: '2026-12-09',
    author: 'Eli Carder',
    byline: 'Published November 27, 2026 · Eli Carder',
    leadFigure: 'growth',
    figures: {
      growth: {
        src: `${SBD_IMG}/00-growth-card.webp`,
        width: 1200,
        height: 750,
        alt: 'Line chart over the Steel Box Direct homepage: monthly Google impressions rise from 4 in May to 19,353 in October 2026.',
        caption: 'Monthly Google impressions, May to October 2026',
      },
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

/** Absolute URL of a case study's lead figure (hub card, Article image, og:image). */
export function caseStudyLeadImage(cs: CaseStudy): CaseStudyFigure & { url: string } {
  const fig = cs.figures[cs.leadFigure];
  if (!fig) throw new Error(`case study ${cs.slug}: unknown leadFigure "${cs.leadFigure}"`);
  return { ...fig, url: `${SITE_URL}${fig.src}` };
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
  const lead = caseStudyLeadImage(cs);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: cs.title,
      description: cs.metaDescription,
      url,
      image: { '@type': 'ImageObject', url: lead.url, width: lead.width, height: lead.height },
      datePublished: cs.datePublished,
      dateModified: cs.dateModified,
      // No Person node with an @id exists in the site graph yet; the url points at
      // the homepage About section, which describes the author.
      author: { '@type': 'Person', name: cs.author, url: `${SITE_URL}/#about-section` },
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
  const studies = sortedCaseStudies(); // same order as the hub cards
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${HUB_URL}#page`,
      url: HUB_URL,
      name: CASE_STUDIES_TITLE,
      description: CASE_STUDIES_INTRO[0],
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      hasPart: studies.map((cs) => ({ '@id': `${caseStudyUrl(cs)}#article` })),
      mainEntity: {
        '@type': 'ItemList',
        '@id': `${HUB_URL}#list`,
        itemListElement: studies.map((cs, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: caseStudyUrl(cs),
          name: cs.cardTitle,
        })),
      },
    },
    breadcrumb(`${HUB_URL}#breadcrumb`, [
      { name: 'Home', url: `${SITE_URL}/` },
      { name: CASE_STUDIES_TITLE, url: HUB_URL },
    ]),
  ];
}
