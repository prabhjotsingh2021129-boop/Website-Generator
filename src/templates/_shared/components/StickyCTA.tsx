import { Fab, Stack, useMediaQuery, useTheme } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useSiteConfig } from '../context/SiteConfigContext';
import { telLink, whatsappLink } from '../utils/links';

export function StickyCTA() {
  const config = useSiteConfig();
  const theme = useTheme();
  const mobile = useMediaQuery(theme.breakpoints.down('md'));
  const wa = config.whatsapp || config.phone;

  if (!mobile) return null;

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        zIndex: 1300,
      }}
    >
      <Fab color="primary" size="medium" href={telLink(config.phone)} aria-label="Call">
        <PhoneIcon />
      </Fab>
      <Fab
        size="medium"
        href={whatsappLink(wa, `Hi ${config.businessName}, I would like to inquire.`)}
        aria-label="WhatsApp"
        sx={{ bgcolor: '#25D366', color: '#fff', '&:hover': { bgcolor: '#1da851' } }}
      >
        <WhatsAppIcon />
      </Fab>
    </Stack>
  );
}
