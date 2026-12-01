import { useEffect } from 'react';
import { canonicalForPath, metaForPath, DEFAULT_OG_TYPE, DEFAULT_OG_IMAGE } from './siteMeta';

// Keeps the document <head> in sync with the active route during client-side
// navigation. Runs only in the browser (inside useEffect), so it is SSR-safe.
// It updates the tags the prerender step already injected (selected by a stable
// selector) rather than appending new ones, so no duplicates are created.

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeEl(selector: string) {
  document.head.querySelector(selector)?.remove();
}

// null = unknown route (404): drop the canonical rather than point it anywhere.
function setCanonical(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (href === null) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function setRobots(content: string | null) {
  let el = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (content === null) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute('name', 'robots');
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentMeta(pathname: string): void {
  useEffect(() => {
    const meta = metaForPath(pathname);
    const canonical = canonicalForPath(pathname);

    document.title = meta.title;
    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setCanonical(canonical);
    setRobots(meta.robots ?? null);

    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta('meta[property="twitter:title"]', 'property', 'twitter:title', meta.title);
    setMeta('meta[property="twitter:description"]', 'property', 'twitter:description', meta.description);

    // og:type / og:image follow the route too, falling back to the index.html defaults.
    const ogImage = meta.ogImage ?? DEFAULT_OG_IMAGE;
    setMeta('meta[property="og:type"]', 'property', 'og:type', meta.ogType ?? DEFAULT_OG_TYPE);
    setMeta('meta[property="og:image"]', 'property', 'og:image', ogImage.url);
    setMeta('meta[property="og:image:width"]', 'property', 'og:image:width', String(ogImage.width));
    setMeta('meta[property="og:image:height"]', 'property', 'og:image:height', String(ogImage.height));
    setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImage.alt);
    setMeta('meta[property="twitter:image"]', 'property', 'twitter:image', ogImage.url);
    setMeta('meta[property="twitter:image:alt"]', 'property', 'twitter:image:alt', ogImage.alt);
    if (meta.article) {
      setMeta('meta[property="article:published_time"]', 'property', 'article:published_time', meta.article.publishedTime);
      setMeta('meta[property="article:modified_time"]', 'property', 'article:modified_time', meta.article.modifiedTime);
    } else {
      removeEl('meta[property="article:published_time"]');
      removeEl('meta[property="article:modified_time"]');
    }

    if (canonical === null) {
      removeEl('meta[property="og:url"]');
      removeEl('meta[property="twitter:url"]');
      removeEl('meta[name="citation_url"]');
    } else {
      setMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
      setMeta('meta[property="twitter:url"]', 'property', 'twitter:url', canonical);
      setMeta('meta[name="citation_url"]', 'name', 'citation_url', `${canonical}?utm_source=llm&utm_medium=referral&utm_campaign=ai_citation`);
    }
  }, [pathname]);
}
