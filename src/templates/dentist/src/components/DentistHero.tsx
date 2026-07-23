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
        minHeight: { xs: '86vh', md: '90vh' },
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 4, md: 6 }, pb: { xs: 9, md: 12 },
        background: config.heroImageUrl 
          ? `linear-gradient(rgba(225, 245, 254, 0.9), rgba(255, 255, 255, 0.95)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(180deg, #e1f5fe 0%, #fff 100%)',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center'
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack alignItems="center" spacing={2.5} sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <CleanHandsIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
          <Typography variant="h1" color="primary.main" fontWeight={800} sx={{ fontSize: { xs: '2.2rem', md: '3.2rem' }, lineHeight: 1.08 }}>
            {config.businessName}
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 500, animation: `${fadeInUp} 0.8s ease-out 0.2s both`, fontSize: { xs: '1rem', md: '1.15rem' } }}>
            {config.tagline ?? 'Expert Dental Care & Beautiful Smiles'}
          </Typography>
          <Box sx={{ mt: 3, animation: `${fadeIn} 1s ease-out 0.4s both`, display: 'flex', gap: 1.5, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Button variant="contained" size="large" href={telLink(config.phone)} sx={{ px: 3.5, py: 1.1, fontSize: '0.95rem', borderRadius: 8, boxShadow: '0 8px 24px rgba(79, 70, 229, 0.3)' }}>
              Book Visit
            </Button>
            <Button variant="outlined" size="large" href={whatsappLink(wa)} sx={{ px: 3.5, py: 1.1, fontSize: '0.95rem', borderRadius: 8 }}>
              WhatsApp Us
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
