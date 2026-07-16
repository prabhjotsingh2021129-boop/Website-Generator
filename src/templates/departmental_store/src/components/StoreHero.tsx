import { Box, Button, Container, Typography, Stack } from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { whatsappLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';

export function StoreHero() {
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
        pt: { xs: 4, md: 6 }, pb: { xs: 9, md: 13 },
        background: config.heroImageUrl 
          ? `linear-gradient(90deg, rgba(183, 28, 28, 0.9), rgba(230, 81, 0, 0.8)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(90deg, #b71c1c, #e65100)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg" sx={{ color: '#fff', position: 'relative', zIndex: 2 }}>
        <Stack spacing={2.5} maxWidth="md" sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
            <StorefrontIcon sx={{ fontSize: 44, opacity: 0.9 }} />
            <Typography variant="overline" sx={{ fontSize: '0.88rem', letterSpacing: 2, opacity: 0.9 }}>Daily Essentials</Typography>
          </Box>
          <Typography variant="h1" fontWeight={800} sx={{ fontSize: { xs: '2.25rem', md: '3.5rem' }, lineHeight: 1.08 }}>
            {config.businessName}
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.95, fontWeight: 500, animation: `${fadeInUp} 0.8s ease-out 0.2s both`, maxWidth: 600, fontSize: { xs: '1rem', md: '1.15rem' } }}>
            {config.tagline || config.about}
          </Typography>
          <Box sx={{ mt: 3, animation: `${fadeIn} 1s ease-out 0.4s both` }}>
            <Button 
              variant="contained" 
              size="large" 
              startIcon={<ShoppingCartIcon />}
              sx={{ bgcolor: '#fff', color: '#b71c1c', px: 3.5, py: 1.1, fontSize: '0.95rem', borderRadius: 8, '&:hover': { bgcolor: '#f5f5f5' } }}
              href={whatsappLink(wa, 'Hi, I want to order groceries.')}
            >
              Order on WhatsApp
            </Button>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
