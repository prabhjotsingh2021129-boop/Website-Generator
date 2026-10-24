import { useState, useEffect, useRef } from 'react';
import { Box, Container, Typography, Stack, Grid, useTheme } from '@mui/material';
import { keyframes } from '@mui/system';

const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
`;

const pulseLine = keyframes`
  0% { width: 0%; opacity: 0; }
  50% { opacity: 1; }
  100% { width: 100%; opacity: 0; }
`;

const slideUp = keyframes`
  0% { opacity: 0; transform: translateY(40px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const publishBounce = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
`;

export function HowItWorksSection() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      let bestIndex = 0;
      let minDistance = Infinity;
      const centerY = window.innerHeight / 2;

      stepRefs.current.forEach((el, index) => {
        if (el) {
          const rect = el.getBoundingClientRect();
          const distanceToCenter = Math.abs(rect.top + rect.height / 2 - centerY);
          if (distanceToCenter < minDistance) {
            minDistance = distanceToCenter;
            bestIndex = index;
          }
        }
      });
      setActiveStep(bestIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    {
      step: '01',
      title: 'Choose Project Type',
      desc: 'Start by selecting what you want to build: Business Card, Mini Site, or Full Website.',
      color: '#4f46e5'
    },
    {
      step: '02',
      title: 'Customize Details',
      desc: 'Fill business details once and adapt your selected template with branding, contact info, and media.',
      color: '#ec4899'
    },
    {
      step: '03',
      title: 'Preview, Publish, Deploy',
      desc: 'Preview instantly, publish your project, and share its live link and QR code.',
      color: '#10b981'
    }
  ];

  return (
    <Box id="how-it-works" component="section" sx={{ py: { xs: 5, md: 12 }, position: 'relative', scrollMarginTop: 88 }}>
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box textAlign="center" mb={{ xs: 4, md: 10 }}>
          <Typography variant="h3" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.02em', color: 'text.primary', fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3.2rem' } }}>
            How it works
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, fontSize: { xs: '0.95rem', sm: '1.25rem' } }}>
            The fastest path from business details to complete digital presence.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="flex-start">
          
          {/* Left Column: Scrollable Steps */}
          <Grid item xs={12} md={5}>
            <Stack spacing={0} sx={{ position: 'relative', pb: { xs: 2, md: '30vh' } }}>
              {/* Connecting line behind steps */}
              <Box sx={{ 
                position: 'absolute', 
                left: { xs: '21px', sm: '27px' }, 
                top: '60px', 
                bottom: { xs: '20px', md: '40vh' }, 
                width: '2px', 
                bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
                zIndex: 0
              }}>
                <Box sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '30%',
                  background: `linear-gradient(to bottom, transparent, ${steps[activeStep].color}, transparent)`,
                  animation: `${float} 3s ease-in-out infinite`,
                  transition: 'background 0.5s ease'
                }} />
              </Box>

              {steps.map((item, i) => (
                <Box 
                  key={i} 
                  ref={(el: HTMLDivElement | null) => {
                    stepRefs.current[i] = el;
                  }}
                  sx={{ 
                    display: 'flex', 
                    gap: { xs: 2, sm: 3 }, 
                    position: 'relative', 
                    zIndex: 1,
                    p: { xs: 1.5, sm: 3, md: 4 },
                    mb: { xs: 1.5, md: 0 },
                    minHeight: { xs: 'auto', md: '40vh' },
                    opacity: { xs: 1, md: activeStep === i ? 1 : 0.4 },
                    transform: activeStep === i ? { xs: 'none', md: 'translateX(10px)' } : 'translateX(0)',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  <Box sx={{ 
                    width: { xs: 44, sm: 56 }, 
                    height: { xs: 44, sm: 56 }, 
                    borderRadius: '50%', 
                    bgcolor: activeStep === i ? item.color : (isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'),
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontWeight: 800, 
                    fontSize: { xs: '1rem', sm: '1.25rem' },
                    color: activeStep === i ? '#fff' : 'text.secondary',
                    boxShadow: activeStep === i ? `0 0 30px ${item.color}60` : 'none',
                    flexShrink: 0,
                    transition: 'all 0.5s ease'
                  }}>
                    {item.step}
                  </Box>
                  <Box pt={0.5}>
                    <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: 'text.primary', fontSize: { xs: '1.15rem', sm: '1.5rem' } }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6, fontSize: { xs: '0.875rem', sm: '1rem' } }}>
                      {item.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </Grid>

          {/* Right Column: Sticky Animated Playing Element */}
          <Grid item xs={12} md={7} sx={{ position: { md: 'sticky' }, top: { md: 120 }, mt: { xs: 1, md: 0 } }}>
            <Box sx={{
              position: 'relative',
              width: '100%',
              aspectRatio: { xs: '16/12', sm: '4/3' },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {/* Dynamic Background glows */}
              <Box sx={{ 
                position: 'absolute', top: '10%', right: '10%', width: '70%', height: '70%', 
                background: `radial-gradient(circle, ${steps[activeStep].color}25 0%, transparent 70%)`, 
                filter: 'blur(50px)', 
                animation: `${float} 8s ease-in-out infinite`,
                transition: 'background 0.5s ease'
              }} />

              {/* The Browser Window Mockup */}
              <Box sx={{
                width: { xs: '96%', sm: '90%' },
                height: { xs: '90%', sm: '80%' },
                bgcolor: isDark ? '#0f172a' : '#ffffff',
                borderRadius: { xs: 3, sm: 4 },
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                boxShadow: isDark ? '0 25px 50px -12px rgba(0,0,0,0.5)' : '0 25px 50px -12px rgba(0,0,0,0.15)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative',
                zIndex: 2,
                animation: `${float} 6s ease-in-out infinite`
              }}>
                {/* macOS Toolbar */}
                <Box sx={{ height: 36, bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#f8fafc', borderBottom: '1px solid', borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', px: 2, gap: 1 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#ef4444' }} />
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#eab308' }} />
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#22c55e' }} />
                  <Box sx={{ ml: 1.5, flex: 1, height: 18, bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 1, position: 'relative', overflow: 'hidden' }}>
                    <Box sx={{ position: 'absolute', top: 0, left: 0, height: '100%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)', animation: `${pulseLine} 3s linear infinite` }} />
                  </Box>
                </Box>

                {/* Animated Inner Content based on activeStep */}
                <Box sx={{ flex: 1, p: { xs: 2, sm: 3, md: 4 }, position: 'relative', overflow: 'hidden' }}>
                  
                  {/* STEP 1: Templates Grid */}
                  <Box sx={{ 
                    position: 'absolute', inset: 0, p: { xs: 2, sm: 3, md: 4 }, display: 'flex', flexWrap: 'wrap', gap: 1.5, 
                    opacity: activeStep === 0 ? 1 : 0, 
                    visibility: activeStep === 0 ? 'visible' : 'hidden',
                    transition: 'all 0.5s ease'
                  }}>
                    {[1, 2, 3, 4].map((_, i) => (
                      <Box key={i} sx={{ 
                        width: 'calc(50% - 6px)', height: '45%', 
                        bgcolor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)', 
                        borderRadius: 2,
                        animation: activeStep === 0 ? `${slideUp} 0.5s ease forwards` : 'none',
                        animationDelay: `${i * 0.1}s`,
                        opacity: 0,
                        border: '1px solid',
                        borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'
                      }}>
                        <Box sx={{ height: '60%', borderBottom: '1px solid', borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }} />
                        <Box sx={{ p: 1, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                          <Box sx={{ width: '60%', height: 6, bgcolor: 'text.secondary', opacity: 0.3, borderRadius: 2 }} />
                          <Box sx={{ width: '40%', height: 6, bgcolor: 'text.secondary', opacity: 0.2, borderRadius: 2 }} />
                        </Box>
                      </Box>
                    ))}
                  </Box>

                  {/* STEP 2: Customization Builder */}
                  <Box sx={{ 
                    position: 'absolute', inset: 0, p: { xs: 2, sm: 3, md: 4 }, display: 'flex', gap: 2,
                    opacity: activeStep === 1 ? 1 : 0, 
                    visibility: activeStep === 1 ? 'visible' : 'hidden',
                    transition: 'all 0.5s ease',
                    transform: activeStep === 1 ? 'scale(1)' : 'scale(0.95)'
                  }}>
                    {/* Fake Form */}
                    <Box sx={{ width: '40%', height: '100%', display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      <Box sx={{ width: '80%', height: 12, bgcolor: 'text.primary', borderRadius: 1 }} />
                      <Box sx={{ width: '100%', height: 26, bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 1 }} />
                      <Box sx={{ width: '100%', height: 26, bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 1 }} />
                      <Box sx={{ width: '100%', height: 48, bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', borderRadius: 1 }} />
                    </Box>
                    {/* Fake Live Preview */}
                    <Box sx={{ flex: 1, height: '100%', bgcolor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)', borderRadius: 2, border: '1px solid', borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', p: 1.5, gap: 1.5 }}>
                      <Box sx={{ width: '100%', height: '40%', bgcolor: steps[1].color, opacity: 0.2, borderRadius: 1, animation: activeStep === 1 ? `${pulseLine} 2s infinite` : 'none' }} />
                      <Box sx={{ width: '60%', height: 10, bgcolor: 'text.secondary', opacity: 0.3, borderRadius: 1 }} />
                      <Box sx={{ width: '40%', height: 10, bgcolor: 'text.secondary', opacity: 0.3, borderRadius: 1 }} />
                    </Box>
                  </Box>

                  {/* STEP 3: Publish the live project */}
                  <Box sx={{ 
                    position: 'absolute', inset: 0, p: { xs: 2, sm: 3, md: 4 }, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
                    opacity: activeStep === 2 ? 1 : 0, 
                    visibility: activeStep === 2 ? 'visible' : 'hidden',
                    transition: 'all 0.5s ease',
                  }}>
                    <Box sx={{ 
                      width: { xs: 70, sm: 90 }, height: { xs: 80, sm: 110 }, 
                      bgcolor: isDark ? 'rgba(16, 185, 129, 0.1)' : 'rgba(16, 185, 129, 0.1)', 
                      border: `2px dashed ${steps[2].color}`,
                      borderRadius: 2,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      animation: activeStep === 2 ? `${publishBounce} 2s ease-in-out infinite` : 'none'
                    }}>
                      <Typography variant="h5" fontWeight={900} color={steps[2].color} sx={{ fontSize: { xs: '1.2rem', sm: '1.6rem' } }}>
                        LIVE
                      </Typography>
                    </Box>
                    <Box sx={{ width: '60%', height: 12, bgcolor: 'text.primary', borderRadius: 4, opacity: 0.8 }} />
                    <Box sx={{ width: '80%', height: 6, bgcolor: 'text.secondary', borderRadius: 2, opacity: 0.3 }} />
                    <Box sx={{ width: '40%', height: 6, bgcolor: 'text.secondary', borderRadius: 2, opacity: 0.3 }} />
                    
                    {/* Animated publishing highlight */}
                    <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100%', background: `linear-gradient(to bottom, transparent, ${steps[2].color}20, transparent)`, animation: `${float} 2s ease-in-out infinite`, pointerEvents: 'none' }} />
                  </Box>

                </Box>
              </Box>

            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
