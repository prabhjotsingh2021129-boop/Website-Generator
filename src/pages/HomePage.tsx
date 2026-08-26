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
import { usePageSeo } from '@/hooks/usePageSeo';
import { ContactPage } from '@/pages/ContactPage';

export function HomePage() {
  usePageSeo({
    title: 'AI Website Builder for Digital Business Cards, Mini Sites & Full Websites',
    description:
      'Launch your digital business card, mini site, or full website in minutes with SiteGenPro. Create and customize through simple clicks or our Telegram chatbot.',
    path: '/',
    keywords:
      'ai website builder, digital business card builder, mini site builder, full website builder, telegram chatbot website',
  });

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
          <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ letterSpacing: '-0.02em', color: 'text.primary', fontSize: { xs: '1.75rem', sm: '2.4rem', md: '3rem' } }}>
            Why choose SiteGen Pro?
          </Typography>
          <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mb: { xs: 5, md: 8 }, fontWeight: 400, maxWidth: 600, mx: 'auto', fontSize: { xs: '0.95rem', sm: '1.25rem' } }}>
            Everything you need to launch business cards, mini sites, and full websites in minutes.
          </Typography>

          <Grid container spacing={3}>
            {[
              { icon: <SpeedIcon fontSize="large" />, title: 'Launch In Minutes', desc: 'Create a digital business card, mini site, or full website quickly from one platform.' },
              { icon: <DevicesIcon fontSize="large" />, title: 'One Brand, Multiple Formats', desc: 'Manage multiple project types under one account with consistent data and design quality.' },
              { icon: <AutoFixHighIcon fontSize="large" />, title: 'Premium Templates', desc: 'Use modern templates optimized for conversion, trust, and mobile-first business discovery.' },
            ].map((feature, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Box sx={{ 
                  p: { xs: 3, md: 4 }, 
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

      {/* MOBILE-ONLY CONTACT SECTION */}
      <Box id="contact" sx={{ display: { xs: 'block', md: 'none' }, scrollMarginTop: 88 }}>
        <ContactPage disableSeo />
      </Box>
    </Box>
  );
}
