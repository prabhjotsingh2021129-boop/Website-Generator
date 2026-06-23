import { useState } from 'react';
import { Box, Typography, keyframes, useTheme } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import {
  TELEGRAM_BOT_DISPLAY_NAME,
  TELEGRAM_BOT_URL,
} from '@/config/telegram';

const pulseRing = keyframes`
  0% { transform: scale(1); opacity: 0.55; }
  70% { transform: scale(1.45); opacity: 0; }
  100% { transform: scale(1.45); opacity: 0; }
`;

const floatBob = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
`;

function TelegramIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

export function TelegramFab() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      component="a"
      href={TELEGRAM_BOT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Build your website on Telegram — ${TELEGRAM_BOT_DISPLAY_NAME}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      sx={{
        position: 'fixed',
        right: { xs: 16, sm: 24 },
        bottom: { xs: 16, sm: 24 },
        zIndex: (t) => t.zIndex.snackbar,
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        textDecoration: 'none',
        animation: `${floatBob} 4s ease-in-out infinite`,
        filter: 'drop-shadow(0 8px 24px rgba(0, 136, 204, 0.35))',
        transition: 'filter 0.3s ease',
        '&:hover': {
          filter: 'drop-shadow(0 12px 32px rgba(0, 136, 204, 0.5))',
          animation: 'none',
        },
        '&:focus-visible': {
          outline: '2px solid #0088cc',
          outlineOffset: 4,
          borderRadius: '999px',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          maxWidth: hovered ? 280 : 0,
          opacity: hovered ? 1 : 0,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          transition: 'max-width 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease',
          mr: hovered ? 1.5 : 0,
        }}
      >
        <Box
          sx={{
            px: 2,
            py: 1.25,
            borderRadius: '999px',
            bgcolor: isDark ? 'rgba(12, 14, 18, 0.92)' : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(12px)',
            border: '1px solid',
            borderColor: isDark ? 'rgba(0, 136, 204, 0.35)' : 'rgba(0, 136, 204, 0.2)',
            boxShadow: isDark
              ? '0 8px 32px rgba(0,0,0,0.4)'
              : '0 8px 24px rgba(0, 136, 204, 0.15)',
          }}
        >
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              fontWeight: 800,
              fontSize: '0.7rem',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#0088cc',
              lineHeight: 1.2,
            }}
          >
            Build on Telegram
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: 'text.primary',
              fontSize: '0.85rem',
              mt: 0.25,
            }}
          >
            {TELEGRAM_BOT_DISPLAY_NAME}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ position: 'relative', flexShrink: 0 }}>
        <Box
          sx={{
            position: 'absolute',
            inset: -4,
            borderRadius: '50%',
            border: '2px solid #0088cc',
            animation: `${pulseRing} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: -4,
            borderRadius: '50%',
            border: '2px solid #4f46e5',
            animation: `${pulseRing} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite`,
            animationDelay: '0.6s',
          }}
        />

        <Box
          sx={{
            width: 58,
            height: 58,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            background: 'linear-gradient(135deg, #0088cc 0%, #229ED9 50%, #4f46e5 100%)',
            boxShadow: '0 4px 20px rgba(0, 136, 204, 0.45), inset 0 1px 0 rgba(255,255,255,0.25)',
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '.MuiBox-root:hover &': { transform: 'scale(1.06)' },
          }}
        >
          <TelegramIcon />
        </Box>

        <Box
          sx={{
            position: 'absolute',
            top: -2,
            right: -2,
            width: 22,
            height: 22,
            borderRadius: '50%',
            bgcolor: '#ec4899',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(236, 72, 153, 0.5)',
            border: '2px solid',
            borderColor: isDark ? '#0c0e12' : '#fff',
          }}
        >
          <SendIcon sx={{ fontSize: 11, color: '#fff', transform: 'rotate(-30deg) translate(1px, -1px)' }} />
        </Box>
      </Box>
    </Box>
  );
}
