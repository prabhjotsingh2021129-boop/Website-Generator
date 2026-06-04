import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';

export function SalonHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        pt: { xs: 4, md: 6 }, pb: { xs: 12, md: 20 },
        background: config.heroImageUrl
          ? `linear-gradient(rgba(74,20,140,.85), rgba(106,27,154,.95)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(135deg, #4a148c 0%, #7b1fa2 60%, #ec407a 100%)',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center'
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack alignItems="center" spacing={3} sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Chip label="Premium Unisex Salon" sx={{ mb: 1, bgcolor: 'rgba(255,255,255,.2)', color: '#fff', px: 2, fontSize: '1rem', letterSpacing: 1 }} />
          <ContentCutIcon sx={{ fontSize: 64, mb: 1, color: '#f48fb1' }} />
          <Typography variant="h1" component="h1" fontWeight={800} sx={{ fontSize: { xs: '3rem', md: '5rem' }, lineHeight: 1.1 }}>
            {config.businessName}
          </Typography>
          {config.tagline && (
            <Typography variant="h5" sx={{ mt: 1, opacity: 0.95, fontWeight: 400, animation: `${fadeInUp} 0.8s ease-out 0.2s both` }}>
              {config.tagline}
            </Typography>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 5, animation: `${fadeIn} 1s ease-out 0.4s both` }}>
            <Button variant="contained" color="secondary" size="large" sx={{ px: 5, py: 1.5, fontSize: '1.1rem', borderRadius: 8, boxShadow: '0 8px 24px rgba(236, 64, 122, 0.4)' }} href={whatsappLink(wa, 'Book appointment')}>
              Book Appointment
            </Button>
            <Button variant="outlined" size="large" href={telLink(config.phone)} sx={{ px: 5, py: 1.5, fontSize: '1.1rem', borderRadius: 8, color: '#fff', borderColor: '#fff', '&:hover': { borderColor: '#f48fb1', color: '#f48fb1' } }}>
              Call Salon
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
