import type { ComponentType } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { getSampleConfig } from '@/data/sampleData';
import { SiteConfigProvider } from './_shared/context/SiteConfigContext';

const templates = import.meta.glob<{ default: ComponentType }>('./mini-site/*/src/App.tsx', {
  eager: true,
});

afterEach(cleanup);

describe.each(Object.entries(templates))('%s', (_path, { default: Template }) => {
  it('renders configured service and gallery images', () => {
    const config = {
      ...getSampleConfig('salon'),
      services: [{ title: 'Custom service', image: 'https://example.com/service.png' }],
      galleryImages: ['https://example.com/gallery.png'],
    };
    const view = render(
      <SiteConfigProvider config={config}>
        <Template />
      </SiteConfigProvider>,
    );
    expect(screen.getByAltText('Custom service').getAttribute('src')).toBe(
      'https://example.com/service.png',
    );
    expect(
      view.container.querySelector('img[src="https://example.com/gallery.png"]'),
    ).not.toBeNull();
  });

  it('does not restore gallery placeholders after the gallery is cleared', () => {
    const config = { ...getSampleConfig('salon'), galleryImages: [] };
    const view = render(
      <SiteConfigProvider config={config}>
        <Template />
      </SiteConfigProvider>,
    );
    expect(view.container.querySelector('img[alt^="Gallery"]')).toBeNull();
  });
});
