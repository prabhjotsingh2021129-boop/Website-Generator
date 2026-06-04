import { useId } from 'react';
import { Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { brandGradientTextSx } from '@/theme/brandCta';

type SiteGenLogoProps = {
  size?: number;
  /** Include “SiteGen Pro” wordmark beside the mark */
  showWordmark?: boolean;
  /** Wrap in home link */
  asLink?: boolean;
  wordmarkSx?: object;
};

export function SiteGenLogo({
  size = 36,
  showWordmark = false,
  asLink = false,
  wordmarkSx = {},
}: SiteGenLogoProps) {
  const gradientId = useId().replace(/:/g, '');
  const glowId = `${gradientId}-glow`;

  const mark = (
    <Box
      component="svg"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      role="img"
      aria-label="SiteGen Pro"
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'block',
        filter: 'drop-shadow(0 4px 12px rgba(79, 70, 229, 0.35))',
      }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
        <linearGradient id={glowId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {/* Outer tile */}
      <rect width="48" height="48" rx="14" fill={`url(#${gradientId})`} />
      <rect width="48" height="48" rx="14" fill={`url(#${glowId})`} />
      {/* Browser window */}
      <rect x="10" y="12" width="28" height="22" rx="4" fill="#fff" fillOpacity="0.96" />
      <circle cx="14.5" cy="16" r="1.4" fill="#4f46e5" />
      <circle cx="18.5" cy="16" r="1.4" fill="#a78bfa" />
      <circle cx="22.5" cy="16" r="1.4" fill="#ec4899" />
      {/* Page content blocks */}
      <rect x="13" y="20" width="14" height="2.5" rx="1.25" fill="#c7d2fe" />
      <rect x="13" y="24.5" width="22" height="2" rx="1" fill="#e0e7ff" />
      <rect x="13" y="28.5" width="18" height="2" rx="1" fill="#e0e7ff" />
      {/* Spark / generate accent */}
      <path
        d="M34 8l1.8 3.6 3.9.6-2.8 2.8.7 3.9-3.6-1.9-3.6 1.9.7-3.9-2.8-2.8 3.9-.6L34 8z"
        fill="#fff"
        fillOpacity="0.95"
      />
      <path
        d="M8 30l1.2 2.4 2.6.4-1.9 1.9.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.9 2.6-.4L8 30z"
        fill="#fff"
        fillOpacity="0.7"
      />
    </Box>
  );

  const content = (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.25,
        textDecoration: 'none',
        color: 'inherit',
      }}
    >
      {mark}
      {showWordmark && (
        <Typography
          component="span"
          sx={{
            fontWeight: 800,
            fontSize: size * 0.38,
            letterSpacing: '-0.03em',
            lineHeight: 1,
            ...brandGradientTextSx,
            ...wordmarkSx,
          }}
        >
          SiteGen Pro
        </Typography>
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
