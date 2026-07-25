import { Box, Container, Typography, Stack, Link, Button, Grid, IconButton } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { SiteGenLogo } from '@/components/brand/SiteGenLogo';

export function AppFooter() {
  return (
    <Box 
      component="footer" 
      sx={{ 
        pt: { xs: 4, sm: 6, md: 10 },
        pb: 4,
        mt: 'auto',
        bgcolor: '#020617', // Always deep dark slate
        color: '#f8fafc',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top subtle gradient border */}
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(79, 70, 229, 0.4), rgba(236, 72, 153, 0.4), transparent)' }} />
      
      {/* Background ambient glows */}
      <Box sx={{ position: 'absolute', top: -150, left: '20%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, transparent 60%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <Box sx={{ position: 'absolute', bottom: -150, right: '10%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, transparent 60%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        
        {/* Premium Footer CTA Box */}
        <Box sx={{ 
          textAlign: 'center', 
          mb: { xs: 5, sm: 8, md: 12 }, 
          p: { xs: 2.5, sm: 5, md: 8 }, 
          borderRadius: { xs: 4, sm: 6 }, 
          position: 'relative',
          overflow: 'hidden',
          bgcolor: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 30px 60px -15px rgba(0,0,0,0.5)',
        }}>
          {/* Animated Gradient Background inside CTA */}
          <Box sx={{ 
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, 
            background: 'linear-gradient(135deg, rgba(79,70,229,0.1), rgba(236,72,153,0.05), transparent)', 
            zIndex: 0 
          }} />

          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <AutoAwesomeIcon sx={{ fontSize: { xs: 36, sm: 48 }, color: 'primary.main', mb: 1.5, opacity: 0.9 }} />
            <Typography variant="h2" fontWeight={900} gutterBottom sx={{ color: '#ffffff', letterSpacing: '-0.02em', fontSize: { xs: '1.65rem', sm: '2.5rem', md: '3.5rem' }, lineHeight: 1.2 }}>
              Ready to launch your <Box component="span" sx={{ background: 'linear-gradient(45deg, #4f46e5, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>business presence?</Box>
            </Typography>
            <Typography variant="h6" paragraph sx={{ color: 'rgba(255,255,255,0.7)', mb: { xs: 3, sm: 4, md: 5 }, fontWeight: 400, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.9rem', sm: '1.1rem' } }}>
              Create digital business cards, mini sites, and full websites from one platform. No credit card required.
            </Typography>
            <Button 
              component={RouterLink}
              to="/create-project"
              variant="contained" 
              size="large"
              sx={{ 
                px: { xs: 4, sm: 6 }, 
                py: { xs: 1.5, sm: 2 },
                borderRadius: 8, 
                fontWeight: 800, 
                fontSize: { xs: '0.95rem', sm: '1.1rem' },
                width: { xs: '100%', sm: 'auto' },
                background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                color: '#ffffff',
                boxShadow: '0 10px 30px -10px rgba(236, 72, 153, 0.5)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'translateY(-3px) scale(1.02)', boxShadow: '0 15px 40px -10px rgba(236, 72, 153, 0.7)' }
              }}
            >
              Start Creating for Free
            </Button>
          </Box>
        </Box>

        {/* Links Grid */}
        <Grid container spacing={{ xs: 4, md: 4 }} justifyContent="space-between" sx={{ mb: 6 }}>
          <Grid item xs={12} md={4}>
            <Stack spacing={2} alignItems={{ xs: 'center', md: 'flex-start' }} textAlign={{ xs: 'center', md: 'left' }}>
              <SiteGenLogo size={36} showWordmark wordmarkSx={{ fontSize: { xs: '1.35rem', md: '1.75rem' } }} />
              <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, maxWidth: 320, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
                The fastest way to build, preview, and deploy business cards, mini sites, and full websites for local businesses and agencies.
              </Typography>
            </Stack>
          </Grid>

          <Grid item xs={12} md={8}>
            <Grid container spacing={{ xs: 3, sm: 4 }} justifyContent={{ xs: 'center', md: 'flex-end' }} textAlign={{ xs: 'left', sm: 'left' }}>
              <Grid item xs={6} sm={3}>
                <Stack spacing={2}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.78rem' }}>Product</Typography>
                  <Link component={RouterLink} to="/features" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Features</Link>
                  <Link component={RouterLink} to="/create-project" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Create Project</Link>
                  <Link component={RouterLink} to="/pricing" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Pricing</Link>
                  <Link component={RouterLink} to="/showcase" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Showcase</Link>
                </Stack>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Stack spacing={2}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.78rem' }}>Company</Typography>
                  <Link component={RouterLink} to="/about" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>About Us</Link>
                  <Link component={RouterLink} to="/contact" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Contact</Link>
                  <Link component={RouterLink} to="/privacy" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Privacy Policy</Link>
                  <Link component={RouterLink} to="/terms" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Terms of Service</Link>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={3}>
                <Stack spacing={2}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.78rem' }}>Resources</Typography>
                  <Link component={RouterLink} to="/help" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Help Center</Link>
                  <Link component={RouterLink} to="/docs" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Documentation</Link>
                  <Link component={RouterLink} to="/api-status" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.88rem', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>API Status</Link>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        
        {/* Bottom Bar */}
        <Box sx={{ mt: 4, pt: 4, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 3 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', fontWeight: 500, textAlign: { xs: 'center', sm: 'left' } }}>
            © {new Date().getFullYear()} SiteGen Pro. All rights reserved.
          </Typography>
          <Stack direction="row" spacing={2}>
            <IconButton href="#" sx={{ color: 'rgba(255,255,255,0.5)', transition: 'all 0.2s', '&:hover': { color: '#1DA1F2', transform: 'translateY(-3px)' } }}>
              <TwitterIcon />
            </IconButton>
            <IconButton href="#" sx={{ color: 'rgba(255,255,255,0.5)', transition: 'all 0.2s', '&:hover': { color: '#0A66C2', transform: 'translateY(-3px)' } }}>
              <LinkedInIcon />
            </IconButton>
            <IconButton href="#" sx={{ color: 'rgba(255,255,255,0.5)', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateY(-3px)' } }}>
              <GitHubIcon />
            </IconButton>
            <IconButton href="#" sx={{ color: 'rgba(255,255,255,0.5)', transition: 'all 0.2s', '&:hover': { color: '#E1306C', transform: 'translateY(-3px)' } }}>
              <InstagramIcon />
            </IconButton>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
