import { create } from 'zustand';
import type { BusinessTypeId, SiteConfig } from '@/types/siteConfig';
import { getSampleConfig } from '@/data/sampleData';
import { getTemplateMetaDefaults } from '@/data/templateMetaDefaults';

const DEFAULT_MINI_SITE_GALLERY = [
  'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1542744094-3a3172720177?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600',
];

export interface AssetFile {
  configField: string;
  file: File;
  previewUrl: string;
  zipPath: string;
}

interface SiteStore {
  businessType: BusinessTypeId | null;
  config: SiteConfig | null;
  assets: AssetFile[];
  serverProjectId: string | null;
  previewKey: number;
  /** Set from hero input; applied when user picks a template on /templates */
  pendingBusinessName: string | null;
  setPendingBusinessName: (name: string | null) => void;
  setBusinessType: (type: BusinessTypeId) => void;
  setConfig: (config: SiteConfig) => void;
  updateConfig: (partial: Partial<SiteConfig>) => void;
  loadSampleData: () => void;
  setAssets: (assets: AssetFile[]) => void;
  addAsset: (asset: AssetFile) => void;
  removeAsset: (configField: string) => void;
  setServerProjectId: (projectId: string | null) => void;
  refreshPreview: () => void;
  reset: () => void;
}

export const useSiteStore = create<SiteStore>((set, get) => ({
  businessType: null,
  config: null,
  assets: [],
  serverProjectId: null,
  previewKey: 0,
  pendingBusinessName: null,

  setPendingBusinessName: (name) => set({ pendingBusinessName: name }),

  setBusinessType: (type) => {
    const sample = getSampleConfig(type);
    const pending = get().pendingBusinessName?.trim();
    set({
      businessType: type,
      config: pending
        ? { ...sample, businessName: pending, projectType: sample.projectType ?? 'website' }
        : { ...sample, projectType: sample.projectType ?? 'website' },
      assets: [],
      serverProjectId: null,
      previewKey: Date.now(),
      pendingBusinessName: null,
    });
  },

  setConfig: (config) => set({ config, previewKey: Date.now() }),

  updateConfig: (partial) => {
    const current = get().config;
    if (!current) return;
    set({ config: { ...current, ...partial }, previewKey: Date.now() });
  },

  loadSampleData: () => {
    const type = get().businessType;
    if (!type) return;
    const current = get().config;
    const projectType = current?.projectType ?? 'website';
    const selectedTemplateId =
      typeof current?.templateMeta?.selectedTemplateId === 'string'
        ? current.templateMeta.selectedTemplateId
        : undefined;
    const sample = getSampleConfig(type);
    set({
      config: {
        ...sample,
        projectType,
        templateMeta: {
          ...getTemplateMetaDefaults(projectType),
          ...(sample.templateMeta ?? {}),
          ...(selectedTemplateId ? { selectedTemplateId } : {}),
        },
      },
      assets: [],
      previewKey: Date.now(),
    });
  },

  setAssets: (assets) => set({ assets }),

  addAsset: (asset) =>
    set((s) => ({
      assets: [...s.assets.filter((a) => a.configField !== asset.configField), asset],
      config: s.config
        ? (() => {
            const nextConfig: SiteConfig = { ...s.config };
            if (asset.configField === 'logoUrl') {
              nextConfig.logoUrl = asset.previewUrl;
              return nextConfig;
            }
            if (asset.configField === 'heroImageUrl') {
              nextConfig.heroImageUrl = asset.previewUrl;
              return nextConfig;
            }
            if (asset.configField.startsWith('galleryImages.')) {
              const parts = asset.configField.split('.');
              const index = Number(parts[1]);
              const currentGallery =
                nextConfig.galleryImages && nextConfig.galleryImages.length > 0
                  ? [...nextConfig.galleryImages]
                  : nextConfig.projectType === 'mini-site'
                    ? [...DEFAULT_MINI_SITE_GALLERY]
                    : [];
              if (!Number.isNaN(index) && index >= 0) {
                if (index < currentGallery.length) {
                  currentGallery[index] = asset.previewUrl;
                } else {
                  currentGallery.push(asset.previewUrl);
                }
                nextConfig.galleryImages = currentGallery.filter(Boolean);
              }
              return nextConfig;
            }
            return nextConfig;
          })()
        : s.config,
      previewKey: Date.now(),
    })),

  removeAsset: (configField) =>
    set((s) => ({
      assets: s.assets.filter((a) => a.configField !== configField),
      previewKey: Date.now(),
    })),

  setServerProjectId: (projectId) => set({ serverProjectId: projectId }),

  refreshPreview: () => set({ previewKey: Date.now() }),

  reset: () =>
    set({
      businessType: null,
      config: null,
      assets: [],
      serverProjectId: null,
      previewKey: 0,
      pendingBusinessName: null,
    }),
}));
