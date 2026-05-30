import { create } from 'zustand';
import type { BusinessTypeId, SiteConfig } from '@/types/siteConfig';
import { getSampleConfig } from '@/data/sampleData';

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

  setBusinessType: (type) => {
    const sample = getSampleConfig(type);
    set({
      businessType: type,
      config: sample,
      assets: [],
      serverProjectId: null,
      previewKey: Date.now(),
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
    set({ config: getSampleConfig(type), assets: [], previewKey: Date.now() });
  },

  setAssets: (assets) => set({ assets }),

  addAsset: (asset) =>
    set((s) => ({
      assets: [...s.assets.filter((a) => a.configField !== asset.configField), asset],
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
    }),
}));
