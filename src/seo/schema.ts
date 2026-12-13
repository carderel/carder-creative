// JS mirror of the global JSON-LD @graph (the canonical copy for crawlers lives in
// index.html <head>; this copy powers the visible "Quick Facts" block on the page).
// Keep the business facts here in sync with index.html.
import { metaForPath } from './siteMeta';

export const BUSINESS_GRAPH: object[] = [
  {
    '@type': 'Organization',
    '@id': 'https://cardercreative.com/#organization',
    name: 'Carder Creative',
    url: 'https://cardercreative.com/',
    logo: { '@type': 'ImageObject', url: 'https://cardercreative.com/logo.png', width: 400, height: 400 },
    sameAs: ['https://www.linkedin.com/company/carder-creative/'],
  },
  {
    '@type': 'LocalBusiness',
    '@id': 'https://cardercreative.com/#business',
    name: 'Carder Creative',
    url: 'https://cardercreative.com/',
    image: 'https://cardercreative.com/logo.png',
    telephone: '+1-614-809-5565',
    address: { '@type': 'PostalAddress', addressLocality: 'Columbus', addressRegion: 'OH', addressCountry: 'US' },
    geo: { '@type': 'GeoCoordinates', latitude: 39.9612, longitude: -82.9988 },
    areaServed: ['Columbus, OH', 'Central Ohio', 'Ohio'],
    parentOrganization: { '@id': 'https://cardercreative.com/#organization' },
  },
  {
    '@type': 'WebSite',
    '@id': 'https://cardercreative.com/#website',
    url: 'https://cardercreative.com/',
    name: 'Carder Creative',
    publisher: { '@id': 'https://cardercreative.com/#organization' },
  },
];

export function schemaForPath(pathname: string): object {
  const meta = metaForPath(pathname);
  const rawNodes = meta.jsonLd ? (Array.isArray(meta.jsonLd) ? meta.jsonLd : [meta.jsonLd]) : [];
  // Same as entry-server.tsx: the @graph wrapper supplies @context, so per-node
  // @context is dropped (it is not valid inside @graph items).
  const perRoute = rawNodes.map((node) => {
    const copy = { ...(node as Record<string, unknown>) };
    delete copy['@context'];
    return copy;
  });
  return { '@context': 'https://schema.org', '@graph': [...BUSINESS_GRAPH, ...perRoute] };
}
