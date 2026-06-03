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
        pt: { xs: 4, md: 6 }, pb: { xs: 12, md: 20 },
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
        <Stack spacing={3} maxWidth="md" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <DirectionsWalkIcon sx={{ fontSize: 48, color: 'secondary.main' }} />
            <Typography variant="overline" color="secondary.main" letterSpacing={4} fontWeight={600} fontSize="1.1rem">
              PREMIUM FOOTWEAR
            </Typography>
          </Box>
          <Typography variant="h1" fontWeight={900} sx={{ fontSize: { xs: '3.5rem', md: '5.5rem' }, lineHeight: 1, textTransform: 'uppercase' }}>
            {config.businessName}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 400, color: 'grey.300', animation: `${fadeInUp} 0.8s ease-out 0.2s both`, maxWidth: 600 }}>
            {config.tagline || config.about}
          </Typography>
          <Box sx={{ mt: 5, animation: `${fadeIn} 1s ease-out 0.4s both` }}>
            <Button 
              variant="contained" 
              color="secondary" 
              size="large" 
              sx={{ px: 5, py: 2, fontSize: '1.2rem', fontWeight: 800, borderRadius: 0, textTransform: 'uppercase' }} 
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
