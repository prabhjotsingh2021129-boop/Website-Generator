import { Box, Button, Container, Stack, Typography } from '@mui/material';
import LocalPharmacyIcon from '@mui/icons-material/LocalPharmacy';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';

export function ChemistHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;
  const meta = config.templateMeta as { deliveryAvailable?: boolean } | undefined;

  return (
    <Box
      component="section"
      id="home"
      sx={{
        pt: { xs: 4, md: 6 }, pb: { xs: 10, md: 16 },
        background: config.heroImageUrl
          ? `linear-gradient(rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.6)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 50%, #00897b 100%)',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack spacing={3} maxWidth="md" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <LocalPharmacyIcon sx={{ fontSize: 48, opacity: 0.9 }} />
            <Typography variant="h6" sx={{ letterSpacing: 2, textTransform: 'uppercase', opacity: 0.8 }}>
              Trusted Pharmacy
            </Typography>
          </Box>
          <Typography variant="h2" component="h1" fontWeight={800} sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, lineHeight: 1.1 }}>
            {config.businessName}
          </Typography>
          {config.tagline && (
            <Typography variant="h5" sx={{ opacity: 0.95, fontWeight: 500, animation: `${fadeInUp} 0.8s ease-out 0.2s both` }}>
              {config.tagline}
            </Typography>
          )}
          {meta?.deliveryAvailable && (
            <Box sx={{ animation: `${fadeInUp} 0.8s ease-out 0.4s both` }}>
              <Typography variant="body1" sx={{ display: 'inline-block', bgcolor: 'rgba(255,255,255,.15)', p: 1.5, px: 3, borderRadius: 8, fontWeight: 600 }}>
                🚚 Home delivery available — order on WhatsApp
              </Typography>
            </Box>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 3, animation: `${fadeIn} 1s ease-out 0.6s both` }}>
            <Button variant="contained" color="secondary" size="large" href={telLink(config.phone)} sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}>
              Call Pharmacy
            </Button>
            <Button
              variant="outlined"
              size="large"
              href={whatsappLink(wa, 'Hi, I need to order medicines.')}
              target="_blank"
              rel="noreferrer"
              startIcon={<WhatsAppIcon />}
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', color: '#fff', borderColor: '#fff', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,.1)' } }}
            >
              Order on WhatsApp
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
