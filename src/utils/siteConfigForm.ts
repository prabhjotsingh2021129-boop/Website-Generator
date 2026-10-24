import type { SiteFormValues } from '@/schemas/siteFormSchema';
import type { SiteConfig } from '@/types/siteConfig';

const DEFAULT_SERVICE_DESCRIPTION =
  'Professional digital service designed to help your business grow.';

export function configToForm(config: SiteConfig): SiteFormValues {
  return {
    ...config,
    projectType: config.projectType ?? 'website',
    email: config.email ?? '',
    googleMapsLink: config.googleMapsLink ?? '',
    social: {
      facebook: config.social?.facebook ?? '',
      instagram: config.social?.instagram ?? '',
      youtube: config.social?.youtube ?? '',
    },
    timings: config.timings ?? [],
    services: (config.services ?? []).map((service) => ({
      ...service,
      description: service.description || DEFAULT_SERVICE_DESCRIPTION,
    })),
    showPrabhjotCredit: config.showPrabhjotCredit ?? true,
    templateMeta: config.templateMeta ?? {},
  };
}

export function formToConfig(
  values: SiteFormValues,
  businessType: SiteConfig['businessType'],
  existingConfig?: SiteConfig | null,
): SiteConfig {
  return {
    ...values,
    projectType: values.projectType ?? existingConfig?.projectType ?? 'website',
    businessType,
    logoUrl: values.logoUrl ?? existingConfig?.logoUrl,
    heroImageUrl: values.heroImageUrl ?? existingConfig?.heroImageUrl,
    galleryImages:
      values.galleryImages === undefined
        ? existingConfig?.galleryImages
        : values.galleryImages.filter(Boolean),
    timings: values.timings ?? [],
    services: values.services ?? [],
    social: {
      facebook: values.social?.facebook || undefined,
      instagram: values.social?.instagram || undefined,
      youtube: values.social?.youtube || undefined,
    },
  };
}
