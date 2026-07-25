import { Box, Container, Typography, Grid, useTheme, Zoom, Fade } from '@mui/material';
import { useState, useEffect } from 'react';

export function ChatSimulationSection() {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const runSequence = async () => {
      while (isMounted) {
        setVisibleCount(0);
        await new Promise(r => setTimeout(r, 1000));
        if (!isMounted) break;
        setVisibleCount(1);
        await new Promise(r => setTimeout(r, 1500));
        if (!isMounted) break;
        setVisibleCount(2);
        await new Promise(r => setTimeout(r, 2000));
        if (!isMounted) break;
        setVisibleCount(3);
        await new Promise(r => setTimeout(r, 1500));
        if (!isMounted) break;
        setVisibleCount(4);
        await new Promise(r => setTimeout(r, 4000));
      }
    };

    runSequence();
    return () => { isMounted = false; };
  }, []);

  return (
    <Box sx={{ 
      py: { xs: 8, md: 10 }, 
      bgcolor: isLight ? '#f8fafc' : 'background.paper', 
      overflow: 'hidden' 
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          
          {/* Left Column: Text */}
          <Grid item xs={12} md={6}>
            <Typography variant="h2" fontWeight={900} sx={{ color: 'text.primary', letterSpacing: '-0.04em', lineHeight: 1.15, fontSize: { xs: '1.85rem', sm: '2.5rem', md: '3rem' } }}>
              Unlimited Edits.<br/>
              Just let us know
            </Typography>
            <Typography variant="h6" sx={{ mt: { xs: 2, md: 4 }, color: 'text.secondary', fontWeight: 400, maxWidth: 400, lineHeight: 1.6, fontSize: { xs: '1rem', sm: '1.25rem' } }}>
              Want to add a promo? Update a photo? Change your hours? Just send us a message and consider it done.
            </Typography>
          </Grid>

          {/* Right Column: Chat Mockup */}
          <Grid item xs={12} md={6}>
            <Box sx={{ 
              position: 'relative', 
              width: '100%', 
              maxWidth: 420, 
              mx: 'auto',
              height: { xs: 460, sm: 540 },
              bgcolor: isLight ? '#ffffff' : 'background.paper', 
              borderRadius: 3, 
              border: '1px solid',
              borderColor: isLight ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.15)',
              boxShadow: isLight 
                ? '0 30px 60px -15px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)' 
                : '0 30px 60px -15px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
              {/* Header */}
              <Box sx={{ 
                p: 2.5, 
                bgcolor: isLight ? '#f8fafc' : 'rgba(255,255,255,0.02)', 
                display: 'flex', 
                alignItems: 'center', 
                gap: 2, 
                borderBottom: '1px solid', 
                borderColor: isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)' 
              }}>
                <Box sx={{ 
                  width: 36, 
                  height: 36, 
                  borderRadius: '50%', 
                  bgcolor: 'primary.main', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  color: 'primary.contrastText', 
                  fontWeight: 800, 
                  fontSize: '1rem',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}>
                  S
                </Box>
                <Box>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: 'text.primary', lineHeight: 1.2 }}>
                    SiteGen Pro Support
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#10b981', fontWeight: 600 }}>
                    Online
                  </Typography>
                </Box>
              </Box>

              {/* Chat Body */}
              <Box sx={{ 
                flex: 1, 
                p: 3, 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 3, 
                overflowY: 'auto',
                '&::-webkit-scrollbar': { display: 'none' },
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
              }}>
                
                {/* Bubble 1 (User) */}
                <Fade in={visibleCount >= 1}>
                  <Box sx={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
                    <Box sx={{ 
                      bgcolor: isLight ? '#f1f5f9' : 'action.hover', 
                      color: 'text.primary', 
                      p: 2, 
                      borderRadius: 3, 
                      borderTopLeftRadius: 4 
                    }}>
                      <Typography variant="body2" sx={{ fontSize: '0.95rem' }}>Can you add a special promo for first time customers?</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block', ml: 1 }}>11:42 AM</Typography>
                  </Box>
                </Fade>

                {/* Bubble 2 (Support) */}
                <Zoom in={visibleCount >= 2} style={{ transformOrigin: 'bottom right' }}>
                  <Box sx={{ alignSelf: 'flex-end', maxWidth: '85%' }}>
                    <Box sx={{ 
                      bgcolor: 'primary.main', 
                      color: 'primary.contrastText', 
                      p: 2, 
                      borderRadius: 3, 
                      borderTopRightRadius: 4, 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)' 
                    }}>
                      <Typography variant="body2" sx={{ fontSize: '0.95rem' }}>Done, live now. Anything else you want updated?</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block', textAlign: 'right', mr: 1 }}>11:48 AM</Typography>
                  </Box>
                </Zoom>

                {/* Bubble 3 (User) */}
                <Fade in={visibleCount >= 3}>
                  <Box sx={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
                    <Box sx={{ 
                      bgcolor: isLight ? '#f1f5f9' : 'action.hover', 
                      color: 'text.primary', 
                      p: 2, 
                      borderRadius: 3, 
                      borderTopLeftRadius: 4 
                    }}>
                      <Typography variant="body2" sx={{ fontSize: '0.95rem' }}>Also need to update my profile picture. Sending you here.</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block', ml: 1 }}>11:52 AM</Typography>
                  </Box>
                </Fade>

                {/* Bubble 4 (Support) */}
                <Zoom in={visibleCount >= 4} style={{ transformOrigin: 'bottom right' }}>
                  <Box sx={{ alignSelf: 'flex-end', maxWidth: '85%' }}>
                    <Box sx={{ 
                      bgcolor: 'primary.main', 
                      color: 'primary.contrastText', 
                      p: 2, 
                      borderRadius: 3, 
                      borderTopRightRadius: 4, 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)' 
                    }}>
                      <Typography variant="body2" sx={{ fontSize: '0.95rem' }}>Nice one! Done and done.</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block', textAlign: 'right', mr: 1 }}>11:58 AM</Typography>
                  </Box>
                </Zoom>

              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
