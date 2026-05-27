import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';

export function SalonHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        background: config.heroImageUrl
          ? `linear-gradient(rgba(74,20,140,.75), rgba(106,27,154,.85)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(120deg, #4a148c 0%, #7b1fa2 50%, #ec407a 100%)',
        color: '#fff',
      }}
    >
      <Container maxWidth="lg">
        <Chip label="Unisex Salon" sx={{ mb: 2, bgcolor: 'rgba(255,255,255,.2)', color: '#fff' }} />
        <ContentCutIcon sx={{ fontSize: 56, mb: 1 }} />
        <Typography variant="h2" component="h1" fontWeight={800}>
          {config.businessName}
        </Typography>
        {config.tagline && (
          <Typography variant="h5" sx={{ mt: 1, opacity: 0.95 }}>
            {config.tagline}
          </Typography>
        )}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
          <Button variant="contained" color="secondary" size="large" href={whatsappLink(wa, 'Book appointment')}>
            Book Appointment
          </Button>
          <Button variant="outlined" size="large" href={telLink(config.phone)} sx={{ color: '#fff', borderColor: '#fff' }}>
            Call Salon
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
