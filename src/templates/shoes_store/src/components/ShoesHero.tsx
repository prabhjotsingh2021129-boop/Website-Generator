import { Box, Button, Container, Typography, Stack } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';
import DirectionsWalkIcon from '@mui/icons-material/DirectionsWalk';

export function ShoesHero() {
  const config = useSiteConfig();

  return (
    <Box
      id="home"
      component="section"
      sx={{
        minHeight: { xs: '86vh', md: '90vh' },
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 4, md: 6 }, pb: { xs: 9, md: 13 },
        bgcolor: '#111827',
        color: '#fff',
        backgroundImage: config.heroImageUrl 
          ? `linear-gradient(rgba(17, 24, 39, 0.8), rgba(17, 24, 39, 0.6)), url(${config.heroImageUrl})` 
          : 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack spacing={2.5} maxWidth="md" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <DirectionsWalkIcon sx={{ fontSize: 38, color: 'secondary.main' }} />
            <Typography variant="overline" color="secondary.main" letterSpacing={2.5} fontWeight={600} fontSize="0.9rem">
              PREMIUM FOOTWEAR
            </Typography>
          </Box>
          <Typography variant="h1" fontWeight={900} sx={{ fontSize: { xs: '2.5rem', md: '3.8rem' }, lineHeight: 1.02, textTransform: 'uppercase' }}>
            {config.businessName}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 400, color: 'grey.300', animation: `${fadeInUp} 0.8s ease-out 0.2s both`, maxWidth: 600, fontSize: { xs: '1rem', md: '1.12rem' } }}>
            {config.tagline || config.about}
          </Typography>
          <Box sx={{ mt: 3, animation: `${fadeIn} 1s ease-out 0.4s both` }}>
            <Button 
              variant="contained" 
              color="secondary" 
              size="large" 
              sx={{ px: 4, py: 1.2, fontSize: '0.95rem', fontWeight: 800, borderRadius: 1, textTransform: 'uppercase' }}
              href={telLink(config.phone)}
            >
              Visit Store
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
