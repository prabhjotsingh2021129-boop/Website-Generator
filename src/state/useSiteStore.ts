import { create } from 'zustand';
import type { BusinessTypeId, SiteConfig } from '@/types/siteConfig';
import { getSampleConfig } from '@/data/sampleData';
import { getTemplateMetaDefaults } from '@/data/templateMetaDefaults';
import { removeIndexedAssets, revokeAssetPreview } from '@/services/projectImages';


export interface AssetFile {
  configField: string;
  file: File;
  previewUrl: string;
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
  removeIndexedAsset: (collection: 'galleryImages' | 'services', index: number) => void;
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
    get().assets.forEach(revokeAssetPreview);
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
    get().assets.forEach(revokeAssetPreview);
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

  setAssets: (assets) => {
    get().assets.filter((asset) => !assets.includes(asset)).forEach(revokeAssetPreview);
    set({ assets });
  },

  addAsset: (asset) => {
    get().assets
      .filter((item) => item.configField === asset.configField && item.previewUrl !== asset.previewUrl)
      .forEach(revokeAssetPreview);
    set((s) => ({
      assets: [...s.assets.filter((a) => a.configField !== asset.configField), asset],
      previewKey: Date.now(),
    }));
  },

  removeAsset: (configField) => {
    get().assets.filter((asset) => asset.configField === configField).forEach(revokeAssetPreview);
    set((s) => ({
      assets: s.assets.filter((a) => a.configField !== configField),
      previewKey: Date.now(),
    }));
  },

  removeIndexedAsset: (collection, index) =>
    set((s) => ({ assets: removeIndexedAssets(s.assets, collection, index) })),

  setServerProjectId: (projectId) => set({ serverProjectId: projectId }),

  refreshPreview: () => set({ previewKey: Date.now() }),

  reset: () => {
    get().assets.forEach(revokeAssetPreview);
    set({
      businessType: null,
      config: null,
      assets: [],
      serverProjectId: null,
      previewKey: 0,
      pendingBusinessName: null,
    });
  },
}));
