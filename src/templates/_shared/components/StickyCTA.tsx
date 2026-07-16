import { Box, Button, useScrollTrigger } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useSiteConfig } from '../context/SiteConfigContext';
import { whatsappLink } from '../utils/links';

export function StickyCTA() {
  const config = useSiteConfig();
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 200 });

  if (!trigger) return null;
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: { xs: 20, md: 32 },
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      <Button
        variant="contained"
        startIcon={<WhatsAppIcon />}
        href={whatsappLink(wa, 'Hi, I want to book an appointment.')}
        sx={{
          bgcolor: 'rgba(37, 211, 102, 0.92)',
          backdropFilter: 'blur(10px)',
          color: '#fff',
          px: { xs: 3.5, md: 4.5 },
          py: 1.15,
          borderRadius: '999px',
          fontSize: '0.95rem',
          fontWeight: 700,
          boxShadow: '0 18px 38px -16px rgba(37, 211, 102, 0.5)',
          pointerEvents: 'auto',
          border: '1px solid rgba(255,255,255,0.2)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          animation: 'slideUp 0.5s ease-out',
          '&:hover': {
            bgcolor: '#25D366',
            transform: 'translateY(-4px) scale(1.02)',
            boxShadow: '0 22px 42px -14px rgba(37, 211, 102, 0.55)',
          },
          '@keyframes slideUp': {
            '0%': { transform: 'translateY(100px)', opacity: 0 },
            '100%': { transform: 'translateY(0)', opacity: 1 }
          }
        }}
      >
        Chat on WhatsApp
      </Button>
    </Box>
  );
}
