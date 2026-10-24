import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { getSampleConfig } from '@/data/sampleData';
import { useSiteStore } from '@/state/useSiteStore';
import { prepareProjectImages } from '@/services/projectImages';
import { SiteForm } from './SiteForm';

describe('builder image editing', () => {
  beforeEach(() => {
    let nextUrl = 0;
    Object.defineProperty(URL, 'createObjectURL', {
      configurable: true,
      value: vi.fn(() => `blob:test-${++nextUrl}`),
    });
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() });
    const store = useSiteStore.getState();
    store.reset();
    store.setBusinessType('salon');
    store.setConfig({ ...getSampleConfig('salon'), projectType: 'mini-site', galleryImages: [] });
  });
  afterEach(cleanup);

  it('keeps uploaded files aligned after deletion and does not refill an empty gallery', async () => {
    render(<SiteForm onNotify={vi.fn()} />);
    fireEvent.click(screen.getByRole('tab', { name: 'Media' }));
    const upload = () => screen.getByText('Upload gallery image').querySelector('input')!;
    fireEvent.change(upload(), {
      target: { files: [new File(['first'], 'first.png', { type: 'image/png' })] },
    });
    await waitFor(() =>
      expect(useSiteStore.getState().config?.galleryImages).toEqual(['blob:test-1']),
    );
    fireEvent.change(upload(), {
      target: { files: [new File(['second'], 'second.png', { type: 'image/png' })] },
    });
    await waitFor(() =>
      expect(useSiteStore.getState().config?.galleryImages).toEqual(['blob:test-1', 'blob:test-2']),
    );

    fireEvent.click(screen.getByRole('button', { name: 'Remove gallery image 1' }));
    await waitFor(() =>
      expect(useSiteStore.getState().config?.galleryImages).toEqual(['blob:test-2']),
    );
    expect(useSiteStore.getState().assets[0].configField).toBe('galleryImages.0');
    const persisted = await prepareProjectImages(
      useSiteStore.getState().config!,
      useSiteStore.getState().assets,
    );
    expect(persisted.galleryImages?.[0]).toMatch(/^data:image\/png;base64,/);

    fireEvent.click(screen.getByRole('button', { name: 'Remove gallery image 1' }));
    await waitFor(() => expect(useSiteStore.getState().config?.galleryImages).toEqual([]));
    fireEvent.click(screen.getByRole('tab', { name: 'Basic info' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Media' }));
    expect(screen.queryByAltText('Gallery 1')).toBeNull();
    expect(useSiteStore.getState().assets).toEqual([]);
    expect(URL.createObjectURL).toHaveBeenCalledTimes(2);
  });
});
