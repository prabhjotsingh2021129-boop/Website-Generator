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
        pt: { xs: 12, md: 16 }, 
        pb: { xs: 10, md: 14 },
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
        <Box sx={{ maxWidth: 800, animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Typography 
            variant="h2" 
            fontWeight={800} 
            sx={{ 
              mb: 2, 
              fontSize: { xs: '2.5rem', md: '4rem' },
              lineHeight: 1.1
            }}
          >
            {config.businessName}
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              mb: 3, 
              color: 'secondary.light',
              fontWeight: 500,
              animation: `${fadeInUp} 0.8s ease-out 0.2s both` 
            }}
          >
            {config.tagline}
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              mb: 5, 
              fontSize: '1.125rem', 
              color: 'grey.300', 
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
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
            >
              Call Store
            </Button>
            <Button 
              variant="outlined" 
              size="large"
              sx={{ color: '#fff', borderColor: '#fff', px: 4, py: 1.5, fontSize: '1.1rem', '&:hover': { borderColor: 'secondary.main', bgcolor: 'rgba(255,255,255,0.1)' } }} 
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
