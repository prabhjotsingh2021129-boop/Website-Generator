import { Box, Container, Typography, Grid, useTheme } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SpeedIcon from '@mui/icons-material/Speed';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import CodeIcon from '@mui/icons-material/Code';

const FEATURES = [
  {
    icon: <AutoAwesomeIcon sx={{ fontSize: 40 }} />,
    title: 'AI-Powered Generation',
    desc: 'Our engine understands your business and generates a complete, context-aware website structure with relevant copy and images.',
    color: '#4f46e5'
  },
  {
    icon: <SpeedIcon sx={{ fontSize: 40 }} />,
    title: 'Instant Deployment',
    desc: 'Download your fully functional React codebase in seconds. Ready to be deployed to Vercel, Netlify, or any static host instantly.',
    color: '#ec4899'
  },
  {
    icon: <DesignServicesIcon sx={{ fontSize: 40 }} />,
    title: 'Premium Components',
    desc: 'Built on top of Material UI with custom, handcrafted themes. Every component is designed to convert and look stunning on any device.',
    color: '#10b981'
  },
  {
    icon: <CodeIcon sx={{ fontSize: 40 }} />,
    title: 'Clean Source Code',
    desc: 'No lock-in. You get full access to the underlying React and Vite source code. It is clean, modular, and easy for developers to extend.',
    color: '#f59e0b'
  }
];

export function FeaturesPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ minHeight: '100vh', pt: { xs: 16, md: 24 }, pb: 12, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: { xs: 10, md: 16 } }}>
          <Typography variant="overline" color="primary.main" fontWeight={800} letterSpacing="0.1em">
            POWERFUL CAPABILITIES
          </Typography>
          <Typography variant="h1" fontWeight={900} sx={{ mt: 2, mb: 4, fontSize: { xs: '3rem', md: '5rem' }, letterSpacing: '-0.03em' }}>
            Everything you need.
            <br />
            <Box component="span" sx={{ color: 'text.secondary' }}>Nothing you don't.</Box>
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', fontWeight: 400, lineHeight: 1.6 }}>
            SiteGen Pro isn't just a site builder. It's an entire web development agency compressed into an intelligent algorithm.
          </Typography>
        </Box>

        {/* Feature Grid */}
        <Grid container spacing={4}>
          {FEATURES.map((feat, i) => (
            <Grid item xs={12} md={6} key={i}>
              <Box sx={{
                p: { xs: 4, md: 6 },
                height: '100%',
                bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#ffffff',
                borderRadius: 6,
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: `0 20px 40px -10px ${feat.color}40`
                }
              }}>
                <Box sx={{ 
                  width: 80, height: 80, borderRadius: 4, 
                  bgcolor: `${feat.color}15`, color: feat.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 4
                }}>
                  {feat.icon}
                </Box>
                <Typography variant="h4" fontWeight={800} gutterBottom>{feat.title}</Typography>
                <Typography variant="body1" color="text.secondary" lineHeight={1.7}>{feat.desc}</Typography>
                
                {/* Decorative background glow */}
                <Box sx={{
                  position: 'absolute', top: -50, right: -50, width: 200, height: 200,
                  background: `radial-gradient(circle, ${feat.color}20 0%, transparent 70%)`,
                  pointerEvents: 'none'
                }} />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
