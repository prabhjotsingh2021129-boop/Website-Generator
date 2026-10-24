import type { ComponentType } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { getSampleConfig } from '@/data/sampleData';
import { SiteConfigProvider } from './_shared/context/SiteConfigContext';

/**
 * Every published template, across all three product types.
 *
 * Published sites are served from the platform's own origin, so a `javascript:` or
 * `data:` URL stored in a project config would execute there. The backend sanitiser
 * only runs on write, so templates must also refuse to render values that were saved
 * before that guard existed — and the guard has to hold for every design, not just
 * the ones that happen to use the shared components.
 */
const templates = import.meta.glob<{ default: ComponentType }>(
  ['./*/src/App.tsx', './*/*/src/App.tsx'],
  { eager: true },
);

/**
 * jsdom has no IntersectionObserver, which the scroll-reveal wrapper used by the
 * website templates needs in order to mount. Assigned directly rather than through
 * vi.stubGlobal because vitest.config.ts enables unstubGlobals, which would revert a
 * stub after the first test and leave the remaining templates unrendered.
 */
class ImmediateIntersectionObserver {
  constructor(private readonly callback: IntersectionObserverCallback) {}
  observe(target: Element) {
    this.callback(
      [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}
globalThis.IntersectionObserver =
  ImmediateIntersectionObserver as unknown as typeof IntersectionObserver;

const HOSTILE_URLS = [
  'javascript:alert(document.cookie)',
  'JavaScript:alert(1)',
  'data:text/html,<script>alert(1)</script>',
];

afterEach(cleanup);

it('discovers every template entry point', () => {
  // Guards against the glob silently matching nothing after a directory move.
  expect(Object.keys(templates).length).toBeGreaterThanOrEqual(25);
});

describe.each(Object.entries(templates))('%s', (_path, { default: Template }) => {
  it.each(HOSTILE_URLS)('never renders %s in an href or iframe src', (hostile) => {
    const config = {
      ...getSampleConfig('salon'),
      googleMapsLink: hostile,
      mapEmbedUrl: hostile,
      social: { facebook: hostile, instagram: hostile, youtube: hostile },
    };

    const view = render(
      <SiteConfigProvider config={config}>
        <Template />
      </SiteConfigProvider>,
    );

    const dangerous = /^\s*(javascript|data|vbscript):/i;
    for (const anchor of view.container.querySelectorAll('a[href]')) {
      expect(anchor.getAttribute('href')).not.toMatch(dangerous);
    }
    for (const frame of view.container.querySelectorAll('iframe[src]')) {
      expect(frame.getAttribute('src')).not.toMatch(dangerous);
    }
  });

  it('still renders legitimate links', () => {
    const config = {
      ...getSampleConfig('salon'),
      googleMapsLink: 'https://maps.google.com/?q=acme',
      social: { facebook: 'https://facebook.com/acme', instagram: '', youtube: '' },
    };

    const view = render(
      <SiteConfigProvider config={config}>
        <Template />
      </SiteConfigProvider>,
    );

    const hrefs = Array.from(view.container.querySelectorAll('a[href]')).map((a) =>
      a.getAttribute('href'),
    );
    // Not every design surfaces maps and socials, so assert only that nothing was
    // mangled: any rendered social/maps link must be the exact value supplied.
    for (const href of hrefs) {
      if (href?.includes('facebook.com')) expect(href).toBe('https://facebook.com/acme');
      if (href?.includes('maps.google.com')) expect(href).toBe('https://maps.google.com/?q=acme');
    }
  });
});
