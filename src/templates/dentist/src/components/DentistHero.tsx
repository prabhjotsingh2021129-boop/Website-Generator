import { Box, Button, Container, Typography, Stack } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';
import CleanHandsIcon from '@mui/icons-material/CleanHands';

export function DentistHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        pt: { xs: 4, md: 6 }, pb: { xs: 12, md: 16 },
        background: config.heroImageUrl 
          ? `linear-gradient(rgba(225, 245, 254, 0.9), rgba(255, 255, 255, 0.95)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(180deg, #e1f5fe 0%, #fff 100%)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center'
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack alignItems="center" spacing={3} sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <CleanHandsIcon sx={{ fontSize: 64, color: 'primary.main', mb: 1 }} />
          <Typography variant="h1" color="primary.main" fontWeight={800} sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, lineHeight: 1.1 }}>
            {config.businessName}
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 500, animation: `${fadeInUp} 0.8s ease-out 0.2s both` }}>
            {config.tagline ?? 'Expert Dental Care & Beautiful Smiles'}
          </Typography>
          <Box sx={{ mt: 5, animation: `${fadeIn} 1s ease-out 0.4s both`, display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button variant="contained" size="large" href={telLink(config.phone)} sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8, boxShadow: '0 8px 24px rgba(79, 70, 229, 0.3)' }}>
              Book Visit
            </Button>
            <Button variant="outlined" size="large" href={whatsappLink(wa)} sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8 }}>
              WhatsApp Us
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
