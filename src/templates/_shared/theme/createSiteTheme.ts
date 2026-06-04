import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import type { SiteConfig } from '../types/siteConfig';

export function createSiteTheme(config: SiteConfig) {
  const primary = config.primaryColor || '#FF5C39'; // Default to a striking orange if not set
  const secondary = config.secondaryColor || '#0B1729'; // Default to deep ink if not set

  const theme = createTheme({
    palette: {
      primary: { main: primary },
      secondary: { main: secondary },
      background: { default: '#fdfbf7', paper: '#ffffff' }, // 'paper' feel
      text: { primary: '#0b1729', secondary: '#475569' }, // 'ink' text
    },
    typography: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      h1: { fontFamily: '"Fraunces", serif', fontWeight: 800, letterSpacing: '-0.03em' },
      h2: { fontFamily: '"Fraunces", serif', fontWeight: 700, letterSpacing: '-0.02em' },
      h3: { fontFamily: '"Fraunces", serif', fontWeight: 700, letterSpacing: '-0.01em' },
      h4: { fontFamily: '"Fraunces", serif', fontWeight: 600 },
      h5: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700 },
      h6: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600 },
      button: { fontWeight: 700, textTransform: 'none', letterSpacing: '0.02em' },
      body1: { fontSize: '1.05rem', lineHeight: 1.6 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: '12px 28px',
            boxShadow: 'none',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            border: '1px solid transparent',
            '&:hover': {
              boxShadow: '0 6px 20px -4px rgb(0 0 0 / 0.2)',
              transform: 'translateY(-2px)'
            },
          },
          contained: {
            '&:hover': {
              boxShadow: '0 8px 25px -5px rgb(0 0 0 / 0.25)',
            }
          },
          outlined: {
            borderWidth: '2px',
            '&:hover': {
              borderWidth: '2px',
            }
          }
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
            border: '1px solid rgba(11, 23, 41, 0.08)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
              transform: 'translateY(-4px)',
              borderColor: 'rgba(11, 23, 41, 0.15)'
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

  return responsiveFontSizes(theme);
}
