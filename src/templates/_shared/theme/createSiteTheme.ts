import { alpha, createTheme, responsiveFontSizes } from '@mui/material/styles';
import type { SiteConfig } from '../types/siteConfig';

export function createSiteTheme(config: SiteConfig) {
  const primary = config.primaryColor || '#FF5C39'; // Default to a striking orange if not set
  const secondary = config.secondaryColor || '#0B1729'; // Default to deep ink if not set
  const accent = '#14B8A6';

  const theme = createTheme({
    palette: {
      primary: { main: primary },
      secondary: { main: secondary },
      success: { main: accent },
      background: { default: '#f8f7f3', paper: '#ffffff' },
      text: { primary: '#0b1729', secondary: '#475569' },
    },
    typography: {
      fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
      h1: { fontFamily: '"Fraunces", serif', fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.04, fontSize: '3.5rem' },
      h2: { fontFamily: '"Fraunces", serif', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1, fontSize: '2.8rem' },
      h3: { fontFamily: '"Fraunces", serif', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.16, fontSize: '2.2rem' },
      h4: { fontFamily: '"Fraunces", serif', fontWeight: 600, letterSpacing: '-0.01em' },
      h5: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 700, letterSpacing: '-0.01em' },
      h6: { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: 600 },
      button: { fontWeight: 700, textTransform: 'none', letterSpacing: '0.015em' },
      subtitle1: { fontSize: '1.06rem', lineHeight: 1.6 },
      body1: { fontSize: '1rem', lineHeight: 1.7 },
      body2: { fontSize: '0.95rem', lineHeight: 1.65 },
    },
    shape: { borderRadius: 14 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          ':root': { colorScheme: 'light' },
          html: { scrollBehavior: 'smooth' },
          body: {
            background:
              'radial-gradient(circle at 10% 0%, rgba(255, 92, 57, 0.06) 0%, transparent 38%), #f8f7f3',
          },
          '*:focus-visible': {
            outline: `3px solid ${alpha(primary, 0.35)}`,
            outlineOffset: 2,
            borderRadius: 8,
          },
          '::selection': {
            backgroundColor: alpha(primary, 0.2),
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            padding: '10px 24px',
            boxShadow: 'none',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            border: '1px solid transparent',
            fontSize: '0.94rem',
            '&:hover': {
              boxShadow: '0 12px 28px -8px rgb(0 0 0 / 0.26)',
              transform: 'translateY(-2px)'
            },
            '&:active': { transform: 'translateY(0)' },
          },
          contained: {
            backgroundImage: `linear-gradient(135deg, ${primary} 0%, ${alpha(primary, 0.85)} 100%)`,
            '&:hover': {
              boxShadow: `0 12px 26px -10px ${alpha(primary, 0.6)}`,
            }
          },
          outlined: {
            borderWidth: '1.5px',
            '&:hover': {
              borderWidth: '1.5px',
              backgroundColor: alpha(primary, 0.06),
            }
          }
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            boxShadow: '0 10px 28px -18px rgb(0 0 0 / 0.35)',
            border: '1px solid rgba(11, 23, 41, 0.09)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              boxShadow: '0 30px 55px -24px rgb(0 0 0 / 0.38)',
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
