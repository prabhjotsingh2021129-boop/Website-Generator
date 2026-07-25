import { Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

type SiteGenLogoProps = {
  size?: number;
  /** Include “SiteGen Pro” wordmark beside the mark */
  showWordmark?: boolean;
  /** Wrap in home link */
  asLink?: boolean;
  wordmarkSx?: object;
  logoSrc?: string;
};

export function SiteGenLogo({
  size = 46,
  showWordmark = false,
  asLink = false,
  wordmarkSx = {},
  logoSrc = '/logo.svg',
}: SiteGenLogoProps) {
  const mark = (
    <Box
      component="img"
      src={logoSrc}
      alt="SiteGen Pro Logo"
      sx={{
        width: size,
        height: size,
        objectFit: 'contain',
        flexShrink: 0,
        display: 'block',
        filter: 'drop-shadow(0 4px 14px rgba(139, 92, 246, 0.5)) drop-shadow(0 2px 8px rgba(236, 72, 153, 0.4))',
        transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease',
        '&:hover': {
          transform: 'scale(1.08) rotate(-2deg)',
          filter: 'drop-shadow(0 8px 22px rgba(236, 72, 153, 0.7))',
        },
      }}
    />
  );

  const content = (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.5,
        textDecoration: 'none',
        color: 'inherit',
      }}
    >
      {mark}
      {showWordmark && (
        <Box sx={{ display: 'inline-flex', alignItems: 'baseline', gap: 0.5 }}>
          <Typography
            component="span"
            sx={{
              fontWeight: 900,
              fontSize: size * 0.46,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'inherit',
              ...wordmarkSx,
            }}
          >
            SiteGen
          </Typography>
          <Typography
            component="span"
            sx={{
              fontWeight: 900,
              fontSize: size * 0.42,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              background: 'linear-gradient(135deg, #4f46e5 0%, #a855f7 50%, #ec4899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              ...wordmarkSx,
            }}
          >
            Pro
          </Typography>
        </Box>
      )}
    </Box>
  );

  if (asLink) {
    return (
      <Box
        component={RouterLink}
        to="/"
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          textDecoration: 'none',
          color: 'inherit',
          transition: 'opacity 0.2s ease',
          '&:hover': { opacity: 0.9 },
        }}
      >
        {content}
      </Box>
    );
  }

  return content;
}
