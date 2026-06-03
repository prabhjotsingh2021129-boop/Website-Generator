import { Box, Button, Container, Typography, Stack, alpha } from '@mui/material';
import ScienceIcon from '@mui/icons-material/Science';
import HomeIcon from '@mui/icons-material/Home';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';

export function LabHero() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box 
      id="home" 
      component="section" 
      sx={{ 
        pt: { xs: 4, md: 6 }, pb: { xs: 10, md: 16 }, 
        bgcolor: 'primary.dark', 
        color: '#fff',
        background: config.heroImageUrl 
          ? `linear-gradient(rgba(13, 71, 161, 0.85), rgba(13, 71, 161, 0.95)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(135deg, #0d47a1 0%, #1565c0 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack spacing={3} alignItems="center" textAlign="center" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Box sx={{ width: 80, height: 80, borderRadius: '50%', bgcolor: alpha('#ffffff', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1 }}>
            <ScienceIcon sx={{ fontSize: 40 }} />
          </Box>
          <Typography variant="h1" fontWeight={800} sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, lineHeight: 1.1 }}>
            {config.businessName}
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9, fontWeight: 400, animation: `${fadeInUp} 0.8s ease-out 0.2s both`, maxWidth: 600 }}>
            {config.tagline || config.about}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 5, animation: `${fadeIn} 1s ease-out 0.4s both` }}>
            <Button 
              variant="contained" 
              color="secondary" 
              size="large" 
              startIcon={<HomeIcon />}
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8, boxShadow: '0 8px 24px rgba(236, 72, 153, 0.4)' }} 
              href={whatsappLink(wa, 'I want to book a home sample collection')}
            >
              Book Home Collection
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8, color: '#fff', borderColor: '#fff', '&:hover': { bgcolor: alpha('#ffffff', 0.1) } }} 
              href={telLink(config.phone)}
            >
              Call Laboratory
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
