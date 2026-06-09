import { Box, Container, Typography, Grid, useTheme } from '@mui/material';

export function AboutPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ minHeight: '100vh', pt: { xs: 16, md: 20 }, pb: 12, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="overline" color="primary.main" fontWeight={800} letterSpacing="0.1em">
              OUR MISSION
            </Typography>
            <Typography variant="h1" fontWeight={900} sx={{ mt: 2, mb: 4, fontSize: { xs: '3rem', md: '4rem' }, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
              Democratizing web development.
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph sx={{ fontWeight: 400, lineHeight: 1.8 }}>
              We started SiteGen Pro because we believe that creating a beautiful, high-performance website shouldn't require weeks of coding or thousands of dollars in agency fees.
            </Typography>
            <Typography variant="h6" color="text.secondary" paragraph sx={{ fontWeight: 400, lineHeight: 1.8 }}>
              By combining cutting-edge AI with modern web frameworks like React and Vite, we've built an engine that designs, writes, and deploys production-ready code in seconds.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ 
              position: 'relative', 
              borderRadius: 8, 
              overflow: 'hidden',
              boxShadow: isDark ? '0 20px 40px -10px rgba(0,0,0,0.8)' : '0 20px 40px -10px rgba(0,0,0,0.1)'
            }}>
              <Box component="img" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" alt="Team" sx={{ width: '100%', display: 'block' }} />
              <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(79,70,229,0.4), transparent)' }} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
