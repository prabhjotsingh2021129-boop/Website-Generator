import { createTheme } from '@mui/material/styles';
import type { SiteConfig } from '../types/siteConfig';

export function createSiteTheme(config: SiteConfig) {
  const primary = config.primaryColor || '#1565c0';
  const secondary = config.secondaryColor || '#ff6f00';
  return createTheme({
    palette: {
      primary: { main: primary },
      secondary: { main: secondary },
      background: { default: '#fafafa' },
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: { fontWeight: 700 },
      h2: { fontWeight: 700 },
      h3: { fontWeight: 600 },
    },
    shape: { borderRadius: 10 },
  });
}
