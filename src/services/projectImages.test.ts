import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getSampleConfig } from '@/data/sampleData';
import type { AssetFile } from '@/state/useSiteStore';
import { useSiteStore } from '@/state/useSiteStore';
import { prepareProjectImages, removeIndexedAssets } from './projectImages';

function asset(configField: string, previewUrl: string): AssetFile {
  return { configField, previewUrl, file: new File(['image'], 'photo.png', { type: 'image/png' }) };
}

describe('project images', () => {
  beforeEach(() => {
    Object.defineProperty(URL, 'revokeObjectURL', { configurable: true, value: vi.fn() });
    useSiteStore.getState().reset();
  });

  it('persists logo, hero, gallery, and service uploads without mutating preview state', async () => {
    const config = {
      ...getSampleConfig('salon'),
      logoUrl: 'blob:logo',
      heroImageUrl: 'blob:hero',
      galleryImages: ['blob:gallery'],
      services: [{ title: 'Haircut', image: 'blob:service' }],
    };
    const result = await prepareProjectImages(config, [
      asset('logoUrl', config.logoUrl),
      asset('heroImageUrl', config.heroImageUrl),
      asset('galleryImages.0', config.galleryImages[0]),
      asset('services.0.image', config.services[0].image),
    ]);
    expect(result.logoUrl).toMatch(/^data:image\/png;base64,/);
    expect(result.heroImageUrl).toMatch(/^data:image\/png;base64,/);
    expect(result.galleryImages?.[0]).toMatch(/^data:image\/png;base64,/);
    expect(result.services[0].image).toMatch(/^data:image\/png;base64,/);
    expect(config.galleryImages).toEqual(['blob:gallery']);
    expect(config.services[0].image).toBe('blob:service');
  });

  it('does not replace a manually edited URL with an old upload', async () => {
    const config = { ...getSampleConfig('salon'), heroImageUrl: 'https://example.com/new.png' };
    const result = await prepareProjectImages(config, [asset('heroImageUrl', 'blob:old')]);
    expect(result.heroImageUrl).toBe(config.heroImageUrl);
  });

  it('rejects an untracked temporary service image instead of saving a broken URL', async () => {
    const config = {
      ...getSampleConfig('salon'),
      services: [{ title: 'Haircut', image: 'blob:lost' }],
    };
    await expect(prepareProjectImages(config, [])).rejects.toThrow('services.0.image');
  });

  it('preserves intentionally empty and unconfigured galleries', async () => {
    const config = getSampleConfig('salon');
    expect((await prepareProjectImages(config, [])).galleryImages).toBeUndefined();
    expect(
      (await prepareProjectImages({ ...config, galleryImages: [] }, [])).galleryImages,
    ).toEqual([]);
  });

  it.each(['galleryImages', 'services'] as const)(
    'reindexes %s uploads after a preceding item is removed',
    (collection) => {
      const suffix = collection === 'services' ? '.image' : '';
      const uploads = [
        asset(`${collection}.0${suffix}`, 'blob:first'),
        asset(`${collection}.1${suffix}`, 'blob:second'),
        asset('heroImageUrl', 'blob:hero'),
      ];
      const result = removeIndexedAssets(uploads, collection, 0);
      expect(result.map((item) => item.configField)).toEqual([
        `${collection}.0${suffix}`,
        'heroImageUrl',
      ]);
      expect(result[0].previewUrl).toBe('blob:second');
      expect(uploads[1].configField).toBe(`${collection}.1${suffix}`);
      expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:first');
      expect(URL.revokeObjectURL).not.toHaveBeenCalledWith('blob:second');
    },
  );

  it('releases superseded uploads without overwriting in-progress form state', () => {
    const store = useSiteStore.getState();
    store.setBusinessType('salon');
    store.addAsset(asset('services.0.image', 'blob:old'));
    store.addAsset(asset('services.0.image', 'blob:new'));
    expect(useSiteStore.getState().assets[0].previewUrl).toBe('blob:new');
    expect(useSiteStore.getState().config?.services[0].image).toBeUndefined();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:old');
    expect(useSiteStore.getState().assets).toHaveLength(1);
    store.reset();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:new');
  });

  it('does not refill an explicitly empty mini-site gallery when uploading', () => {
    const store = useSiteStore.getState();
    store.setBusinessType('salon');
    store.setConfig({ ...getSampleConfig('salon'), projectType: 'mini-site', galleryImages: [] });
    store.addAsset(asset('galleryImages.0', 'blob:only'));
    expect(useSiteStore.getState().config?.galleryImages).toEqual([]);
    expect(useSiteStore.getState().assets[0].previewUrl).toBe('blob:only');
  });
});
