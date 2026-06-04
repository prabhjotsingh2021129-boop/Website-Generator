import { createContext, useContext, type ReactNode } from 'react';
import type { SiteConfig } from '../types/siteConfig';
const defaultConfig: SiteConfig = {
  businessType: 'chemist',
  businessName: 'Business',
  ownerName: 'Owner',
  phone: '',
  address: '',
  city: '',
  timings: [],
  about: '',
  services: [],
  social: {},
};

const SiteConfigContext = createContext<SiteConfig>(defaultConfig);

export function SiteConfigProvider({
  config,
  children,
}: {
  config: SiteConfig;
  children: ReactNode;
}) {
  return <SiteConfigContext.Provider value={config}>{children}</SiteConfigContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSiteConfig(): SiteConfig {
  return useContext(SiteConfigContext);
}
