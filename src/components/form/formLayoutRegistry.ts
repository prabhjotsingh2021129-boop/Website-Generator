import type { SiteConfig } from '@/types/siteConfig';

export type FormSectionId =
  | 'business'
  | 'contact'
  | 'services'
  | 'media'
  | 'templateMeta'
  | 'theme';

export interface FormStepConfig {
  id: FormSectionId;
  label: string;
}

export interface FormLayoutConfig {
  steps: FormStepConfig[];
  show: {
    tagline: boolean;
    about: boolean;
    services: boolean;
    timings: boolean;
    maps: boolean;
    social: boolean;
    media: boolean;
  };
}

function baseSteps(projectType: SiteConfig['projectType']): FormStepConfig[] {
  if (projectType === 'business-card') {
    return [
      { id: 'business', label: 'Basic info' },
      { id: 'contact', label: 'Contact' },
      { id: 'templateMeta', label: 'Template Content' },
      { id: 'media', label: 'Media' },
      { id: 'theme', label: 'Theme' },
    ];
  }
  if (projectType === 'mini-site') {
    return [
      { id: 'business', label: 'Basic info' },
      { id: 'contact', label: 'Contact' },
      { id: 'services', label: 'Services' },
      { id: 'templateMeta', label: 'Template Content' },
      { id: 'media', label: 'Media' },
      { id: 'theme', label: 'Theme' },
    ];
  }
  return [
    { id: 'business', label: 'Basic info' },
    { id: 'contact', label: 'Contact & location' },
    { id: 'services', label: 'Services' },
    { id: 'media', label: 'Media' },
    { id: 'theme', label: 'Theme' },
  ];
}

export function getFormLayoutConfig(projectType: SiteConfig['projectType']): FormLayoutConfig {
  if (projectType === 'business-card') {
    return {
      steps: baseSteps(projectType),
      show: {
        tagline: false,
        about: true,
        services: false,
        timings: false,
        maps: true,
        social: true,
        media: true,
      },
    };
  }

  if (projectType === 'mini-site') {
    return {
      steps: baseSteps(projectType),
      show: {
        tagline: true,
        about: true,
        services: true,
        timings: false,
        maps: true,
        social: true,
        media: true,
      },
    };
  }

  return {
    steps: baseSteps(projectType),
    show: {
      tagline: true,
      about: true,
      services: true,
      timings: true,
      maps: true,
      social: true,
      media: true,
    },
  };
}
