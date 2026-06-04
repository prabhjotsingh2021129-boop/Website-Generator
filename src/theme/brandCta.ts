import type { SxProps, Theme } from '@mui/material';

/** Gradient text — logo, hero accent lines, etc. */
export const brandGradientTextSx: SxProps<Theme> = {
  background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

/** SiteGen Pro primary CTA — gradient pill; same in navbar and hero. */
export const brandGradientCtaSx: SxProps<Theme> = {
  fontWeight: 700,
  textTransform: 'none',
  color: '#fff',
  background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
  boxShadow: '0 4px 14px 0 rgba(236, 72, 153, 0.39)',
  transition: 'all 0.25s ease',
  '&:hover': {
    background: 'linear-gradient(45deg, #4338ca, #db2777)',
    boxShadow: '0 6px 20px rgba(236, 72, 153, 0.35)',
    transform: 'translateY(-2px)',
  },
};
