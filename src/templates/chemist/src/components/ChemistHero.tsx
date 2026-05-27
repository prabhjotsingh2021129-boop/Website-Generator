import { Box, Button, Container, Stack, Typography } from '@mui/material';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';

export function ChemistHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;
  const meta = config.templateMeta as { deliveryAvailable?: boolean } | undefined;

  return (
    <Box
      component="section"
      id="home"
      sx={{
        py: { xs: 6, md: 10 },
        background: config.heroImageUrl
          ? `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 50%, #00897b 100%)',
        color: '#fff',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={2} maxWidth="md">
          <LocalPharmacyIcon sx={{ fontSize: 48, opacity: 0.9 }} />
          <Typography variant="h3" component="h1" fontWeight={700}>
            {config.businessName}
          </Typography>
          {config.tagline && (
            <Typography variant="h6" sx={{ opacity: 0.95 }}>
              {config.tagline}
            </Typography>
          )}
          {meta?.deliveryAvailable && (
            <Typography variant="body1" sx={{ bgcolor: 'rgba(255,255,255,.15)', p: 1.5, borderRadius: 1 }}>
              🚚 Home delivery available — order on WhatsApp
            </Typography>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 2 }}>
            <Button variant="contained" color="secondary" size="large" href={telLink(config.phone)}>
              Call Pharmacy
            </Button>
            <Button
              variant="outlined"
              size="large"
              href={whatsappLink(wa, 'Hi, I need to order medicines.')}
              target="_blank"
              rel="noreferrer"
              startIcon={<WhatsAppIcon />}
              sx={{ color: '#fff', borderColor: '#fff', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,.1)' } }}
            >
              Order on WhatsApp
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
