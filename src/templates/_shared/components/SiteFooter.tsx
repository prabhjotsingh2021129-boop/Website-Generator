import { Box, Container, Grid, Link, Typography, Stack, IconButton, Divider } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import { useSiteConfig } from '../context/SiteConfigContext';
import { fullAddress, telLink } from '../utils/links';

export function SiteFooter() {
  const config = useSiteConfig();
  const year = new Date().getFullYear();

  return (
    <Box component="footer" sx={{ bgcolor: '#0f172a', color: 'grey.300', pt: { xs: 8, md: 10 }, pb: 4, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Brand Info */}
          <Grid item xs={12} md={4}>
            <Typography variant="h4" fontWeight={800} color="#fff" gutterBottom sx={{ letterSpacing: -0.5 }}>
              {config.businessName}
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.7, maxWidth: 320 }}>
              {config.tagline || 'Delivering excellence and quality service to our customers.'}
            </Typography>
            <Stack direction="row" spacing={1}>
              {config.social.facebook && (
                <IconButton href={config.social.facebook} target="_blank" sx={{ color: 'grey.400', '&:hover': { color: '#1877f2', bgcolor: 'rgba(24,119,242,0.1)' } }}>
                  <FacebookIcon />
                </IconButton>
              )}
              {config.social.instagram && (
                <IconButton href={config.social.instagram} target="_blank" sx={{ color: 'grey.400', '&:hover': { color: '#e4405f', bgcolor: 'rgba(228,64,95,0.1)' } }}>
                  <InstagramIcon />
                </IconButton>
              )}
              {config.social.youtube && (
                <IconButton href={config.social.youtube} target="_blank" sx={{ color: 'grey.400', '&:hover': { color: '#ff0000', bgcolor: 'rgba(255,0,0,0.1)' } }}>
                  <YouTubeIcon />
                </IconButton>
              )}
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="#fff" fontWeight={600} gutterBottom>
              Quick Links
            </Typography>
            <Stack spacing={1.5} sx={{ mt: 2 }}>
              <Link href="#home" color="inherit" underline="hover" sx={{ width: 'fit-content', '&:hover': { color: 'primary.light' } }}>Home</Link>
              <Link href="#services" color="inherit" underline="hover" sx={{ width: 'fit-content', '&:hover': { color: 'primary.light' } }}>Services</Link>
              <Link href="#about" color="inherit" underline="hover" sx={{ width: 'fit-content', '&:hover': { color: 'primary.light' } }}>About Us</Link>
              <Link href="#contact" color="inherit" underline="hover" sx={{ width: 'fit-content', '&:hover': { color: 'primary.light' } }}>Contact</Link>
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" color="#fff" fontWeight={600} gutterBottom>
              Contact Us
            </Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <LocationOnIcon sx={{ color: 'primary.main', opacity: 0.8 }} />
                <Typography variant="body2" sx={{ opacity: 0.9 }}>{fullAddress(config)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <PhoneIcon sx={{ color: 'primary.main', opacity: 0.8 }} />
                <Link href={telLink(config.phone)} color="inherit" underline="none" sx={{ opacity: 0.9, '&:hover': { color: 'primary.light' } }}>
                  +91 {config.phone}
                </Link>
              </Box>
              {config.email && (
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <EmailIcon sx={{ color: 'primary.main', opacity: 0.8 }} />
                  <Link href={`mailto:${config.email}`} color="inherit" underline="none" sx={{ opacity: 0.9, '&:hover': { color: 'primary.light' } }}>
                    {config.email}
                  </Link>
                </Box>
              )}
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 4 }} />
        
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            © {year} {config.businessName}. All rights reserved.
          </Typography>
          {config.showPrabhjotCredit !== false && (
            <Typography variant="body2" sx={{ opacity: 0.5, letterSpacing: 1 }}>
              Designed by Prabhjot
            </Typography>
          )}
        </Box>
      </Container>
    </Box>
  );
}
