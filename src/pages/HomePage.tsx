import { Box, Container, Typography, Grid } from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SpeedIcon from '@mui/icons-material/Speed';
import DevicesIcon from '@mui/icons-material/Devices';
import { ValueFlowSection } from '@/components/home/ValueFlowSection';
import { ShowcaseSection } from '@/components/home/ShowcaseSection';
import { ChatSimulationSection } from '@/components/home/ChatSimulationSection';
import { FaqSection } from '@/components/home/FaqSection';
import { HowItWorksSection } from '@/components/home/HowItWorksSection';
import { HeroSection } from '@/components/home/HeroSection';

export function HomePage() {
  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {/* HERO SECTION */}
      <HeroSection />
      <HowItWorksSection />

      {/* VALUE FLOW DIAGRAM */}
      <ValueFlowSection />

      {/* SHOWCASE MARQUEES */}
      <ShowcaseSection />

      {/* FEATURES SECTION */}
      <Box
        id="features"
        component="section"
        sx={{
        py: { xs: 8, md: 10 },
        scrollMarginTop: 88,
        bgcolor: 'background.paper',
        backgroundImage: 'linear-gradient(45deg, var(--mui-palette-divider) 25%, transparent 25%, transparent 50%, var(--mui-palette-divider) 50%, var(--mui-palette-divider) 75%, transparent 75%, transparent)',
        backgroundSize: '40px 40px',
        position: 'relative'
      }}>
        {/* Soft overlay to fade the pattern slightly so it isn't too strong */}
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, bgcolor: 'background.paper', opacity: 0.85, zIndex: 0 }} />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ letterSpacing: '-0.02em', color: 'text.primary' }}>
            Why choose SiteGen Pro?
          </Typography>
          <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mb: 8, fontWeight: 400, maxWidth: 600, mx: 'auto' }}>
            Everything you need to spin up a local business website in minutes, not days.
          </Typography>

          <Grid container spacing={4}>
            {[
              { icon: <SpeedIcon fontSize="large" />, title: 'Lightning Fast', desc: 'Generate a complete React website instantly. Just fill in the details and download the ZIP.' },
              { icon: <DevicesIcon fontSize="large" />, title: 'Fully Responsive', desc: 'Every template is built with Material UI and looks perfect on mobile, tablet, and desktop.' },
              { icon: <AutoFixHighIcon fontSize="large" />, title: 'Modern Aesthetics', desc: 'Premium, conversion-optimized designs that make local businesses look highly professional.' },
            ].map((feature, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Box sx={{ 
                  p: 4, 
                  height: '100%', 
                  bgcolor: 'background.paper', 
                  borderRadius: 4, 
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 12px 24px -4px rgba(0,0,0,0.1)' }
                }}>
                  <Box sx={{ display: 'inline-flex', p: 2, borderRadius: 3, bgcolor: 'rgba(79,70,229,0.1)', color: 'primary.main', mb: 3 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" fontWeight={700} gutterBottom sx={{ color: 'text.primary' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {feature.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CHAT SIMULATION */}
      <ChatSimulationSection />

      {/* FAQ SECTION */}
      <FaqSection />
    </Box>
  );
}
