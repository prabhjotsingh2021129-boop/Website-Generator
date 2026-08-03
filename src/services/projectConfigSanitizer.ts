import type { SiteConfig } from '@/types/siteConfig';

export function sanitizeProjectConfigByType(config: SiteConfig): SiteConfig {
  const projectType = config.projectType ?? 'website';

  if (projectType === 'business-card') {
    return {
      projectType,
      businessType: config.businessType,
      businessName: config.businessName,
      ownerName: config.ownerName,
      tagline: config.tagline,
      phone: config.phone,
      whatsapp: config.whatsapp,
      email: config.email,
      address: config.address,
      city: config.city,
      state: config.state,
      pincode: config.pincode,
      mapEmbedUrl: config.mapEmbedUrl,
      googleMapsLink: config.googleMapsLink,
      about: config.about,
      social: config.social,
      logoUrl: config.logoUrl,
      heroImageUrl: config.heroImageUrl,
      primaryColor: config.primaryColor,
      secondaryColor: config.secondaryColor,
      showPrabhjotCredit: config.showPrabhjotCredit,
      templateMeta: config.templateMeta,
      timings: [],
      services: [],
      features: [],
      galleryImages: [],
    };
  }

  if (projectType === 'mini-site') {
    const { timings: _timings, ...rest } = config;
    return {
      ...rest,
      projectType,
      timings: [],
    };
  }

  return {
    ...config,
    projectType,
  };
}
