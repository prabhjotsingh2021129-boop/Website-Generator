import { Box, Button, Container, Typography, Stack } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';
import { fadeInUp, scaleUp } from '@shared/theme/animations';

export function BeautyHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        bgcolor: '#0B1729', // Fallback dark ink color
      }}
    >
      {/* Cinematic Full-Bleed Background */}
      <Box 
        sx={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: config.heroImageUrl 
            ? `url(${config.heroImageUrl})`
            : 'url(https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.6,
          transform: 'scale(1.05)',
          animation: 'slowZoom 20s ease-out infinite alternate',
          '@keyframes slowZoom': {
            '0%': { transform: 'scale(1)' },
            '100%': { transform: 'scale(1.1)' }
          }
        }}
      />
      
      {/* Dark Vignette Overlay */}
      <Box 
        sx={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'radial-gradient(circle at center, transparent 0%, rgba(11, 23, 41, 0.8) 100%)',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, pt: { xs: 8, md: 9 } }}>
        <Stack spacing={3} sx={{ maxWidth: 720 }}>
          {/* Glassmorphism Pill */}
          <Box 
            sx={{ 
              animation: `${fadeInUp} 0.8s cubic-bezier(0.4, 0, 0.2, 1) both`,
              display: 'inline-flex',
              alignSelf: 'flex-start',
              bgcolor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              px: 1.8, py: 0.7, borderRadius: 10
            }}
          >
            <Typography variant="overline" color="#fff" letterSpacing={2.5} fontWeight={600} sx={{ lineHeight: 1 }}>
              PREMIUM BEAUTY & BRIDAL STUDIO
            </Typography>
          </Box>
          
          {/* Massive Typography */}
          <Typography 
            variant="h1" 
            sx={{ 
              color: '#fff', 
              fontSize: { xs: '2.35rem', md: '3.6rem', lg: '4.3rem' },
              lineHeight: 1.03,
              animation: `${fadeInUp} 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.1s both`
            }}
          >
            {config.businessName}
          </Typography>
          
          <Typography 
            variant="h5" 
            sx={{ 
              color: 'rgba(255, 255, 255, 0.8)', 
              fontWeight: 400, 
              maxWidth: 600,
              fontSize: { xs: '1rem', md: '1.15rem' },
              lineHeight: 1.5,
              animation: `${fadeInUp} 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s both` 
            }}
          >
            {config.tagline || config.about}
          </Typography>
          
          {/* Brutalist Button */}
          <Box sx={{ animation: `${scaleUp} 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.3s both`, pt: 1, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <Button 
              variant="contained" 
              color="primary" 
              size="large" 
              sx={{ 
                borderRadius: 2, // Squarer, brutalist feel
                px: 4.5,
                py: 1.2,
                fontSize: '1rem',
                border: '2px solid #FF5C39',
                boxShadow: '8px 8px 0px rgba(255, 92, 57, 0.3)',
                '&:hover': {
                  transform: 'translate(-4px, -4px)',
                  boxShadow: '12px 12px 0px rgba(255, 92, 57, 0.4)',
                }
              }} 
              href={whatsappLink(wa, 'Hi, I want to book a bridal consultation.')}
            >
              Book Consultation
            </Button>
            <Button
              variant="outlined"
              size="large"
              href={telLink(config.phone)}
              sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.6)', px: 3.6, py: 1.2, '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' } }}
            >
              Call Studio
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
