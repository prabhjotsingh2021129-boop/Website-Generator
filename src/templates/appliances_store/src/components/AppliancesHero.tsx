import { Box, Button, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';

export function AppliancesHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box 
      id="home" 
      component="section" 
      sx={{ 
        minHeight: { xs: '88vh', md: '92vh' },
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 9, md: 12 },
        pb: { xs: 8, md: 11 },
        background: config.heroImageUrl 
          ? `linear-gradient(to right, rgba(17, 24, 39, 0.9) 0%, rgba(17, 24, 39, 0.7) 100%), url(${config.heroImageUrl})`
          : 'linear-gradient(135deg, #111827 0%, #1f2937 100%)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ maxWidth: 740, animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Typography 
            variant="h2" 
            fontWeight={800} 
            sx={{ 
              mb: 2, 
              fontSize: { xs: '2.15rem', md: '3.15rem' },
              lineHeight: 1.1
            }}
          >
            {config.businessName}
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              mb: 3, 
              color: 'rgba(255,255,255,0.88)',
              fontWeight: 500,
              fontSize: { xs: '1rem', md: '1.15rem' },
              animation: `${fadeInUp} 0.8s ease-out 0.2s both` 
            }}
          >
            {config.tagline}
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              mb: 4,
              fontSize: '1rem',
              color: 'rgba(255,255,255,0.8)', 
              maxWidth: 600,
              animation: `${fadeInUp} 0.8s ease-out 0.4s both` 
            }}
          >
            {config.about}
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', animation: `${fadeIn} 1s ease-out 0.6s both` }}>
            <Button 
              variant="contained" 
              color="secondary" 
              size="large"
              href={telLink(config.phone)} 
              sx={{ px: 3.5, py: 1.1, fontSize: '0.95rem' }}
            >
              Call Store
            </Button>
            <Button 
              variant="outlined" 
              size="large"
              sx={{ color: '#fff', borderColor: '#fff', px: 3.5, py: 1.1, fontSize: '0.95rem', '&:hover': { borderColor: 'secondary.main', bgcolor: 'rgba(255,255,255,0.1)' } }}
              href={whatsappLink(wa)}
            >
              Get Quote
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
