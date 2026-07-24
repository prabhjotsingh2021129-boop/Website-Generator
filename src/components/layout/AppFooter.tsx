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
        pt: { xs: 8, md: 10 },
        pb: 4,
        mt: 'auto',
        bgcolor: '#020617', // Very deep slate
        color: '#f8fafc',
        position: 'relative',
        overflow: 'hidden'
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
          mb: { xs: 10, md: 12 }, 
          p: { xs: 5, md: 8 }, 
          borderRadius: 6, 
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
            <AutoAwesomeIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2, opacity: 0.8 }} />
            <Typography variant="h2" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.02em', fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
              Ready to launch your <Box component="span" sx={{ background: 'linear-gradient(45deg, #4f46e5, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>business presence?</Box>
            </Typography>
            <Typography variant="h6" color="rgba(255,255,255,0.7)" paragraph sx={{ mb: 5, fontWeight: 400, maxWidth: 600, mx: 'auto' }}>
              Create digital business cards, mini sites, and full websites from one platform. No credit card required.
            </Typography>
            <Button 
              component={RouterLink}
              to="/create-project"
              variant="contained" 
              size="large"
              sx={{ 
                px: 6, 
                py: 2,
                borderRadius: 8, 
                fontWeight: 800, 
                fontSize: '1.1rem',
                background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                boxShadow: '0 10px 30px -10px rgba(236, 72, 153, 0.6)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'translateY(-3px) scale(1.02)', boxShadow: '0 15px 40px -10px rgba(236, 72, 153, 0.8)' }
              }}
            >
              Start Creating for Free
            </Button>
          </Box>
        </Box>

        {/* Links Grid */}
        <Grid container spacing={{ xs: 6, md: 4 }} justifyContent="space-between" sx={{ mb: 6 }}>
          <Grid item xs={12} md={4}>
            <Stack spacing={2} alignItems={{ xs: 'center', md: 'flex-start' }} textAlign={{ xs: 'center', md: 'left' }}>
              <SiteGenLogo size={44} showWordmark wordmarkSx={{ fontSize: '1.75rem' }} />
              <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, maxWidth: 320 }}>
                The fastest way to build, preview, and deploy business cards, mini sites, and full websites for local businesses and agencies.
              </Typography>
            </Stack>
          </Grid>

          <Grid item xs={12} md={8}>
            <Grid container spacing={4} justifyContent={{ xs: 'center', md: 'flex-end' }} textAlign={{ xs: 'center', sm: 'left' }}>
              <Grid item xs={6} sm={3}>
                <Stack spacing={2.5}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Product</Typography>
                  <Link component={RouterLink} to="/features" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Features</Link>
                  <Link component={RouterLink} to="/create-project" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Create Project</Link>
                  <Link component={RouterLink} to="/pricing" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Pricing</Link>
                  <Link component={RouterLink} to="/showcase" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Showcase</Link>
                </Stack>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Stack spacing={2.5}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Company</Typography>
                  <Link component={RouterLink} to="/about" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>About Us</Link>
                  <Link component={RouterLink} to="/contact" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Contact</Link>
                  <Link component={RouterLink} to="/privacy" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Privacy Policy</Link>
                  <Link component={RouterLink} to="/terms" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Terms of Service</Link>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={3}>
                <Stack spacing={2.5}>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Resources</Typography>
                  <Link component={RouterLink} to="/help" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Help Center</Link>
                  <Link component={RouterLink} to="/docs" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>Documentation</Link>
                  <Link component={RouterLink} to="/api-status" sx={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', transition: 'all 0.2s', '&:hover': { color: '#fff', transform: 'translateX(4px)' } }}>API Status</Link>
                </Stack>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        
        {/* Bottom Bar */}
        <Box sx={{ mt: 4, pt: 4, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 3 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', fontWeight: 500 }}>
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
