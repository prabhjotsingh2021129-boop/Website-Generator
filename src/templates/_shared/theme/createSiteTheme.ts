import { createTheme } from '@mui/material/styles';
import type { SiteConfig } from '../types/siteConfig';

export function createSiteTheme(config: SiteConfig) {
  const primary = config.primaryColor || '#1565c0';
  const secondary = config.secondaryColor || '#ff6f00';
  return createTheme({
    palette: {
      primary: { main: primary },
      secondary: { main: secondary },
      background: { default: '#fdfdfd', paper: '#ffffff' },
    },
    typography: {
      fontFamily: '"Plus Jakarta Sans", "Inter", "Roboto", sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.025em' },
      h2: { fontWeight: 800, letterSpacing: '-0.02em' },
      h3: { fontWeight: 700, letterSpacing: '-0.01em' },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      button: { fontWeight: 600, textTransform: 'none' },
    },
    shape: { borderRadius: 16 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            padding: '10px 24px',
            boxShadow: 'none',
            transition: 'all 0.2s',
            '&:hover': {
              boxShadow: '0 8px 16px -4px rgb(0 0 0 / 0.15)',
              transform: 'translateY(-2px)'
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            boxShadow: '0 10px 30px -10px rgb(0 0 0 / 0.1)',
            border: '1px solid rgba(0,0,0,0.05)',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: '0 20px 40px -10px rgb(0 0 0 / 0.1)',
              transform: 'translateY(-4px)'
            }
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });
}
