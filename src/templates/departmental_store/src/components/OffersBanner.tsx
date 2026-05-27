import { Box, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { whatsappLink } from '@shared/utils/links';

export function OffersBanner() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { offersText?: string };
  const wa = config.whatsapp || config.phone;
  if (!meta?.offersText) return null;

  return (
    <Box sx={{ bgcolor: 'secondary.main', color: 'secondary.contrastText', py: 1.5, textAlign: 'center' }}>
      <Container>
        <Typography component="a" href={whatsappLink(wa, 'I want to place an order')} sx={{ color: 'inherit', textDecoration: 'none', fontWeight: 600 }}>
          🛒 {meta.offersText} — Order on WhatsApp
        </Typography>
      </Container>
    </Box>
  );
}
