import { Box, Button, Container, Typography, Stack } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { whatsappLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';

export function BeautyHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        py: { xs: 12, md: 20 },
        textAlign: 'center',
        background: config.heroImageUrl 
          ? `linear-gradient(rgba(252, 228, 236, 0.8), rgba(248, 187, 217, 0.9)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(180deg, #fce4ec 0%, #f8bbd9 60%, #fff 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack spacing={3} alignItems="center" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Typography variant="overline" color="secondary" letterSpacing={6} fontWeight={600}>
            BEAUTY & BRIDAL STUDIO
          </Typography>
          <Typography 
            variant="h1" 
            color="primary" 
            sx={{ 
              fontFamily: '"Playfair Display", "Georgia", serif', 
              fontSize: { xs: '3rem', md: '5rem' },
              fontWeight: 600,
              fontStyle: 'italic',
              lineHeight: 1.1
            }}
          >
            {config.businessName}
          </Typography>
          <Typography 
            variant="h5" 
            color="text.secondary" 
            sx={{ 
              fontWeight: 400, 
              maxWidth: 600, 
              mx: 'auto',
              animation: `${fadeInUp} 0.8s ease-out 0.2s both` 
            }}
          >
            {config.tagline || config.about}
          </Typography>
          <Box sx={{ animation: `${fadeIn} 1s ease-out 0.4s both`, mt: 4 }}>
            <Button 
              variant="contained" 
              color="primary" 
              size="large" 
              sx={{ 
                borderRadius: 8, 
                px: 5, 
                py: 1.5, 
                fontSize: '1.1rem',
                boxShadow: '0 8px 24px rgba(236, 72, 153, 0.3)'
              }} 
              href={whatsappLink(wa, 'Hi, I want to book a bridal consultation.')}
            >
              Book Consultation
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
