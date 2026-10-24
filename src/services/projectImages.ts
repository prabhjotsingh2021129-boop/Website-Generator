import type { AssetFile } from '@/state/useSiteStore';
import type { SiteConfig } from '@/types/siteConfig';

export function revokeAssetPreview(asset: AssetFile) {
  if (asset.previewUrl.startsWith('blob:')) URL.revokeObjectURL(asset.previewUrl);
}

export function removeIndexedAssets(
  assets: AssetFile[],
  collection: 'galleryImages' | 'services',
  index: number,
): AssetFile[] {
  const pattern = new RegExp(`^${collection}\\.(\\d+)(.*)$`);
  return assets.flatMap((asset) => {
    const match = asset.configField.match(pattern);
    if (!match) return [asset];
    const assetIndex = Number(match[1]);
    if (assetIndex === index) {
      revokeAssetPreview(asset);
      return [];
    }
    return [
      {
        ...asset,
        configField:
          assetIndex > index ? `${collection}.${assetIndex - 1}${match[2]}` : asset.configField,
      },
    ];
  });
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('Failed to read image file. Please upload it again.'));
    reader.readAsDataURL(file);
  });
}

/** Convert only the selected uploads; never persist browser-local object URLs. */
export async function prepareProjectImages(
  config: SiteConfig,
  assets: AssetFile[],
): Promise<SiteConfig> {
  const persistImage = async (value: string | undefined, field: string) => {
    const asset = assets.find((item) => item.configField === field && item.previewUrl === value);
    if (asset) return fileToDataUrl(asset.file);
    if (value?.startsWith('blob:')) {
      throw new Error(`Please re-upload the image in ${field} before saving or publishing.`);
    }
    return value;
  };

  return {
    ...config,
    social: { ...config.social },
    templateMeta: config.templateMeta ? { ...config.templateMeta } : undefined,
    timings: (config.timings ?? []).map((timing) => ({ ...timing })),
    features: config.features ? [...config.features] : [],
    logoUrl: await persistImage(config.logoUrl, 'logoUrl'),
    heroImageUrl: await persistImage(config.heroImageUrl, 'heroImageUrl'),
    galleryImages: config.galleryImages
      ? await Promise.all(
          config.galleryImages.map(
            async (image, index) => (await persistImage(image, `galleryImages.${index}`)) ?? '',
          ),
        )
      : undefined,
    services: await Promise.all(
      (config.services ?? []).map(async (service, index) => ({
        ...service,
        image: await persistImage(service.image, `services.${index}.image`),
      })),
    ),
  };
}
