// eslint-disable-next-line no-restricted-imports -- reason: document head updates are imperative browser side effects.
import { useEffect } from 'react';

const SEO_BASE_URL = 'https://www.sitegenpro.in';
const SITE_NAME = 'SiteGenPro';

/**
 * Defines SEO properties for a route-level page.
 */
interface IUsePageSeoParams {
  /** Page title without site suffix. */
  title: string;
  /** Meta description used for search and social previews. */
  description: string;
  /** Absolute route path like "/" or "/pricing". */
  path: string;
  /** Optional comma separated keywords list. */
  keywords?: string;
  /** Set false to skip applying SEO updates. */
  enabled?: boolean;
}

/**
 * Creates or updates a meta element in document head.
 *
 * @param {string} selector - CSS selector to find an existing tag.
 * @param {() => HTMLMetaElement} createTag - Factory for creating missing tags.
 * @param {string} content - Meta content value to set.
 * @returns {void}
 */
function upsertMetaTag(
  selector: string,
  createTag: () => HTMLMetaElement,
  content: string,
): void {
  const existingTag = document.head.querySelector(selector);
  const metaTag =
    existingTag instanceof HTMLMetaElement ? existingTag : createTag();
  metaTag.content = content;
  if (!existingTag) {
    document.head.append(metaTag);
  }
}

/**
 * Applies per-route SEO metadata to the current document.
 *
 * @param {IUsePageSeoParams} params - Route metadata inputs.
 * @returns {void}
 */
export function usePageSeo({
  title,
  description,
  path,
  keywords,
  enabled = true,
}: IUsePageSeoParams): void {
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = new URL(normalizedPath, SEO_BASE_URL).toString();
    const fullTitle = `${title} | ${SITE_NAME}`;

    document.title = fullTitle;

    upsertMetaTag(
      'meta[name="description"]',
      () => {
        const tag = document.createElement('meta');
        tag.setAttribute('name', 'description');
        return tag;
      },
      description,
    );

    if (keywords) {
      upsertMetaTag(
        'meta[name="keywords"]',
        () => {
          const tag = document.createElement('meta');
          tag.setAttribute('name', 'keywords');
          return tag;
        },
        keywords,
      );
    }

    upsertMetaTag(
      'meta[property="og:title"]',
      () => {
        const tag = document.createElement('meta');
        tag.setAttribute('property', 'og:title');
        return tag;
      },
      fullTitle,
    );
    upsertMetaTag(
      'meta[property="og:description"]',
      () => {
        const tag = document.createElement('meta');
        tag.setAttribute('property', 'og:description');
        return tag;
      },
      description,
    );
    upsertMetaTag(
      'meta[property="og:url"]',
      () => {
        const tag = document.createElement('meta');
        tag.setAttribute('property', 'og:url');
        return tag;
      },
      canonicalUrl,
    );
    upsertMetaTag(
      'meta[name="twitter:title"]',
      () => {
        const tag = document.createElement('meta');
        tag.setAttribute('name', 'twitter:title');
        return tag;
      },
      fullTitle,
    );
    upsertMetaTag(
      'meta[name="twitter:description"]',
      () => {
        const tag = document.createElement('meta');
        tag.setAttribute('name', 'twitter:description');
        return tag;
      },
      description,
    );

    const existingCanonicalTag = document.head.querySelector(
      'link[rel="canonical"]',
    );
    const canonicalTag =
      existingCanonicalTag instanceof HTMLLinkElement
        ? existingCanonicalTag
        : document.createElement('link');
    if (!(existingCanonicalTag instanceof HTMLLinkElement)) {
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.append(canonicalTag);
    }
    canonicalTag.href = canonicalUrl;
  }, [description, enabled, keywords, path, title]);
}
