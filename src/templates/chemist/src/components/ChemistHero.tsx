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
        minHeight: { xs: '86vh', md: '90vh' },
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 4, md: 6 }, pb: { xs: 8, md: 12 },
        background: config.heroImageUrl
          ? `linear-gradient(rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.6)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(135deg, #1b5e20 0%, #2e7d32 50%, #00897b 100%)',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack spacing={2.5} maxWidth="md" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <LocalPharmacyIcon sx={{ fontSize: 40, opacity: 0.9 }} />
            <Typography variant="h6" sx={{ letterSpacing: 1.4, textTransform: 'uppercase', opacity: 0.8, fontSize: '0.92rem' }}>
              Trusted Pharmacy
            </Typography>
          </Box>
          <Typography variant="h2" component="h1" fontWeight={800} sx={{ fontSize: { xs: '2.1rem', md: '3rem' }, lineHeight: 1.1 }}>
            {config.businessName}
          </Typography>
          {config.tagline && (
            <Typography variant="h5" sx={{ opacity: 0.95, fontWeight: 500, animation: `${fadeInUp} 0.8s ease-out 0.2s both`, fontSize: { xs: '1rem', md: '1.15rem' } }}>
              {config.tagline}
            </Typography>
          )}
          {meta?.deliveryAvailable && (
            <Box sx={{ animation: `${fadeInUp} 0.8s ease-out 0.4s both` }}>
              <Typography variant="body1" sx={{ display: 'inline-block', bgcolor: 'rgba(255,255,255,.15)', p: 1.1, px: 2.2, borderRadius: 8, fontWeight: 600, fontSize: '0.92rem' }}>
                🚚 Home delivery available — order on WhatsApp
              </Typography>
            </Box>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 2, animation: `${fadeIn} 1s ease-out 0.6s both` }}>
            <Button variant="contained" color="secondary" size="large" href={telLink(config.phone)} sx={{ px: 3.5, py: 1.1, fontSize: '0.95rem' }}>
              Call Pharmacy
            </Button>
            <Button
              variant="outlined"
              size="large"
              href={whatsappLink(wa, 'Hi, I need to order medicines.')}
              target="_blank"
              rel="noreferrer"
              startIcon={<WhatsAppIcon />}
              sx={{ px: 3.5, py: 1.1, fontSize: '0.95rem', color: '#fff', borderColor: '#fff', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,.1)' } }}
            >
              Order on WhatsApp
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
