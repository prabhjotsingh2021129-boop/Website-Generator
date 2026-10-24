import { Box, Container, Grid, Link, Typography, Stack, IconButton, Divider, Button, alpha } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useSiteConfig } from '../context/SiteConfigContext';
import { fullAddress, telLink } from '../utils/links';
import { safeLinkUrl } from '@/utils/safeUrl';

export function SiteFooter() {
  const config = useSiteConfig();
  const year = new Date().getFullYear();
  // Stored configs can predate URL validation, so re-check before rendering.
  const facebook = safeLinkUrl(config.social?.facebook);
  const instagram = safeLinkUrl(config.social?.instagram);
  const youtube = safeLinkUrl(config.social?.youtube);

  return (
    <Box component="footer" sx={{ mt: 'auto' }}>
      {/* Mega CTA Block */}
      <Box sx={{ bgcolor: 'secondary.main', color: '#fff', py: { xs: 7, md: 10 }, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at 20% 150%, #ffffff 0%, transparent 50%), radial-gradient(circle at 80% -50%, #ffffff 0%, transparent 50%)' }} />
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h2" fontWeight={800} gutterBottom sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 2 }}>
            Ready to get started?
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, mb: 4, fontWeight: 400, maxWidth: 600, mx: 'auto', fontSize: { xs: '1rem', md: '1.08rem' } }}>
            Join thousands of satisfied customers who have chosen {config.businessName} for excellence and quality.
          </Typography>
          <Button 
            variant="contained" 
            size="large" 
            endIcon={<ArrowForwardIcon />}
            href={telLink(config.phone)}
            sx={{
              bgcolor: 'primary.main', 
              color: '#fff', 
              px: 4.5,
              py: 1.4,
              fontSize: '1rem',
              borderRadius: 999,
              boxShadow: '0 14px 30px -16px rgba(255, 92, 57, 0.7)',
              '&:hover': { bgcolor: 'primary.dark', transform: 'translateY(-3px)' }
            }}
          >
            Contact Us Today
          </Button>
        </Container>
      </Box>

      {/* Main Footer Content */}
      <Box sx={{ bgcolor: '#0b1729', color: 'grey.300', pt: { xs: 9, md: 11 }, pb: 4 }}>
        <Container maxWidth="lg">
          <Grid container spacing={6}>
            {/* Brand Info */}
            <Grid item xs={12} md={4}>
              <Typography variant="h4" fontWeight={800} color="#fff" gutterBottom sx={{ letterSpacing: -0.5, fontSize: { xs: '1.55rem', md: '1.8rem' } }}>
                {config.businessName}
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, opacity: 0.8, lineHeight: 1.7, maxWidth: 320 }}>
                {config.tagline || 'Delivering excellence and quality service to our customers.'}
              </Typography>
              <Stack direction="row" spacing={1}>
                {facebook && (
                  <IconButton href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" sx={{ color: 'grey.400', '&:hover': { color: '#1877f2', bgcolor: alpha('#1877f2', 0.1) } }}>
                    <FacebookIcon />
                  </IconButton>
                )}
                {instagram && (
                  <IconButton href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" sx={{ color: 'grey.400', '&:hover': { color: '#e4405f', bgcolor: alpha('#e4405f', 0.1) } }}>
                    <InstagramIcon />
                  </IconButton>
                )}
                {youtube && (
                  <IconButton href={youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" sx={{ color: 'grey.400', '&:hover': { color: '#ff0000', bgcolor: alpha('#ff0000', 0.1) } }}>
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
                <Link href="#home" color="inherit" underline="none" sx={{ width: 'fit-content', transition: 'all .2s ease', '&:hover': { color: 'primary.main', transform: 'translateX(4px)' } }}>Home</Link>
                <Link href="#services" color="inherit" underline="none" sx={{ width: 'fit-content', transition: 'all .2s ease', '&:hover': { color: 'primary.main', transform: 'translateX(4px)' } }}>Services</Link>
                <Link href="#about" color="inherit" underline="none" sx={{ width: 'fit-content', transition: 'all .2s ease', '&:hover': { color: 'primary.main', transform: 'translateX(4px)' } }}>About Us</Link>
                <Link href="#contact" color="inherit" underline="none" sx={{ width: 'fit-content', transition: 'all .2s ease', '&:hover': { color: 'primary.main', transform: 'translateX(4px)' } }}>Contact</Link>
              </Stack>
            </Grid>

            {/* Contact Info */}
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="h6" color="#fff" fontWeight={600} gutterBottom>
                Contact Us
              </Typography>
              <Stack spacing={2} sx={{ mt: 2 }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <LocationOnIcon sx={{ color: 'primary.main', opacity: 0.9 }} />
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>{fullAddress(config)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <PhoneIcon sx={{ color: 'primary.main', opacity: 0.9 }} />
                  <Link href={telLink(config.phone)} color="inherit" underline="none" sx={{ opacity: 0.9, '&:hover': { color: 'primary.main' } }}>
                    +91 {config.phone}
                  </Link>
                </Box>
                {config.email && (
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <EmailIcon sx={{ color: 'primary.main', opacity: 0.9 }} />
                    <Link href={`mailto:${config.email}`} color="inherit" underline="none" sx={{ opacity: 0.9, '&:hover': { color: 'primary.main' } }}>
                      {config.email}
                    </Link>
                  </Box>
                )}
              </Stack>
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.05)', my: 4 }} />
          
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ opacity: 0.6 }}>
              © {year} {config.businessName}. All rights reserved.
            </Typography>
            {config.showPrabhjotCredit !== false && (
              <Typography variant="body2" sx={{ opacity: 0.4, letterSpacing: 1 }}>
                Designed by Prabhjot
              </Typography>
            )}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
