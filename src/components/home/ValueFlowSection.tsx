import { Box, Container, Typography, Stack } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

export function ValueFlowSection() {
  return (
    <Box sx={{ 
      py: { xs: 8, md: 10 }, 
      bgcolor: 'background.paper', 
      position: 'relative', 
      overflow: 'hidden',
      backgroundImage: 'radial-gradient(var(--mui-palette-divider) 1px, transparent 1px)',
      backgroundSize: '24px 24px'
    }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={{ xs: 4, md: 10 }}>
          <Typography variant="h3" fontWeight={800} gutterBottom sx={{ letterSpacing: '-0.02em', color: 'text.primary', maxWidth: 800, mx: 'auto', fontSize: { xs: '1.65rem', sm: '2.4rem', md: '3.2rem' }, lineHeight: 1.25 }}>
            Your business needs more than one link in bio.
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, fontSize: { xs: '0.95rem', sm: '1.25rem' } }}>
            Build a complete presence stack: digital card, mini site, and full website from one account.
          </Typography>
        </Box>

        <Box sx={{ position: 'relative', minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          
          {/* SVG Connecting Lines (Visible mainly on desktop) */}
          <Box sx={{ 
            position: 'absolute', 
            top: 0, left: 0, right: 0, bottom: 0, 
            zIndex: 0, 
            display: { xs: 'none', md: 'block' },
            pointerEvents: 'none'
          }}>
            <svg width="100%" height="100%" viewBox="0 0 1000 400" preserveAspectRatio="none">
              {/* Left to Center Lines */}
              <path d="M 280 80 C 350 80, 350 200, 420 200" fill="none" stroke="#4f46e5" strokeWidth="2" strokeOpacity="0.4" />
              <path d="M 280 200 C 350 200, 350 200, 420 200" fill="none" stroke="#4f46e5" strokeWidth="2" strokeOpacity="0.4" />
              <path d="M 280 320 C 350 320, 350 200, 420 200" fill="none" stroke="#4f46e5" strokeWidth="2" strokeOpacity="0.4" />

              {/* Path from SiteGen to Outputs */}
              <path d="M 580 200 C 650 200, 650 80, 720 80" fill="none" stroke="#4f46e5" strokeWidth="3" strokeOpacity="0.6" />
              <path d="M 580 200 C 650 200, 650 200, 720 200" fill="none" stroke="#4f46e5" strokeWidth="3" strokeOpacity="0.6" />
              <path d="M 580 200 C 650 200, 650 320, 720 320" fill="none" stroke="#4f46e5" strokeWidth="3" strokeOpacity="0.6" />

              {/* Left Side Animated Particles */}
              <g>
                <circle r="6" fill="rgba(79, 70, 229, 0.4)" />
                <circle r="3" fill="#4f46e5" />
                <animateMotion dur="3s" repeatCount="indefinite" begin="0s" path="M 280 80 C 350 80, 350 200, 420 200" />
              </g>
              <g>
                <circle r="6" fill="rgba(79, 70, 229, 0.4)" />
                <circle r="3" fill="#4f46e5" />
                <animateMotion dur="3.5s" repeatCount="indefinite" begin="-1s" path="M 280 200 C 350 200, 350 200, 420 200" />
              </g>
              <g>
                <circle r="6" fill="rgba(79, 70, 229, 0.4)" />
                <circle r="3" fill="#4f46e5" />
                <animateMotion dur="2.8s" repeatCount="indefinite" begin="-2s" path="M 280 320 C 350 320, 350 200, 420 200" />
              </g>

              {/* Right Side Animated Particles */}
              <g>
                <circle r="8" fill="rgba(79, 70, 229, 0.4)" />
                <circle r="4" fill="#4f46e5" />
                <animateMotion dur="2.5s" repeatCount="indefinite" begin="-0.5s" path="M 580 200 C 650 200, 650 80, 720 80" />
              </g>
              <g>
                <circle r="8" fill="rgba(79, 70, 229, 0.4)" />
                <circle r="4" fill="#4f46e5" />
                <animateMotion dur="3s" repeatCount="indefinite" begin="-1.5s" path="M 580 200 C 650 200, 650 200, 720 200" />
              </g>
              <g>
                <circle r="8" fill="rgba(79, 70, 229, 0.4)" />
                <circle r="4" fill="#4f46e5" />
                <animateMotion dur="2.7s" repeatCount="indefinite" begin="-2.5s" path="M 580 200 C 650 200, 650 320, 720 320" />
              </g>
            </svg>
          </Box>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems="center" justifyContent="space-between" sx={{ width: '100%', position: 'relative', zIndex: 1 }}>
            
            {/* Left Column: Existing Channels */}
            <Box sx={{ width: { xs: '100%', md: '28%' } }}>
              <Typography variant="overline" sx={{ display: 'block', mb: 2, color: 'text.secondary', fontWeight: 700, letterSpacing: '0.1em' }}>
                YOUR CURRENT TOUCHPOINTS
              </Typography>
              <Stack spacing={2}>
                <ChannelCard icon="I" title="IG/TikTok" subtitle="Bookings via DMs" color="#d8b4e2" />
                <ChannelCard icon="G" title="Google Profile" subtitle="Ranks locally" color="#c1e1c1" />
                <ChannelCard icon="3" title="3rd Party Platforms" subtitle="Zillow, Thumbtack, etc." color="#b4c6e7" />
              </Stack>
            </Box>

            {/* Center: Connector Icon */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mx: { xs: 0, md: -2 }, my: { xs: 2.5, md: 0 }, zIndex: 2 }}>
              <Box sx={{ 
                width: { xs: 36, md: 40 }, 
                height: { xs: 36, md: 40 }, 
                borderRadius: '50%', 
                bgcolor: 'rgba(79, 70, 229, 0.1)', 
                border: '1px solid #4f46e5', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                color: '#4f46e5',
                boxShadow: '0 4px 12px rgba(79,70,229,0.15)'
              }}>
                <Typography variant="h6" fontWeight={800} sx={{ lineHeight: 1, fontSize: { xs: '1rem', md: '1.25rem' } }}>+</Typography>
              </Box>
            </Box>

            {/* Center Column: SiteGen Pro */}
            <Box sx={{ width: { xs: '100%', md: '36%' }, position: 'relative' }}>
              <Box sx={{ 
                position: 'absolute', top: -8, left: -8, right: -8, bottom: -8, 
                borderRadius: { xs: 4, sm: 5, md: 6 }, border: '2px solid rgba(79, 70, 229, 0.2)', 
                animation: 'pulseBorder 2s infinite',
                '@keyframes pulseBorder': { '0%, 100%': { opacity: 0.5 }, '50%': { opacity: 1 } }
              }} />
              <Box sx={{ 
                p: { xs: 2.5, sm: 3 }, 
                bgcolor: 'background.paper', 
                borderRadius: { xs: 4, sm: 5, md: 6 }, 
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)',
                border: '2px solid',
                borderColor: 'divider',
                position: 'relative',
                zIndex: 2,
                textAlign: 'center'
              }}>
                <Box sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'rgba(79, 70, 229, 0.1)', color: '#4f46e5', px: 1.25, py: 0.4, borderRadius: 12, fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.05em' }}>
                  NEW
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5, mb: 1.5, pt: { xs: 1, sm: 0 } }}>
                  <Box sx={{ width: { xs: 40, sm: 48 }, height: { xs: 40, sm: 48 }, borderRadius: 2.5, bgcolor: 'rgba(79, 70, 229, 0.1)', color: '#4f46e5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <AutoAwesomeIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />
                  </Box>
                  <Typography variant="h6" fontWeight={800} sx={{ color: 'text.primary', lineHeight: 1.2, fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>
                    Your SiteGen Pro website
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: { xs: '0.875rem', sm: '0.95rem' } }}>
                  Your brand. Your domain. Ranks on Google and ChatGPT.
                </Typography>
              </Box>
            </Box>

            {/* Right Column: Results */}
            <Box sx={{ width: { xs: '100%', md: '28%' } }}>
              <Typography variant="overline" sx={{ display: 'block', mb: 1.5, color: 'text.secondary', fontWeight: 700, letterSpacing: '0.1em' }}>
                BUSINESS PRESENCE OUTCOMES
              </Typography>
              <Stack spacing={1.5}>
                <OutputCard icon={<TrendingUpIcon />} title="+40%" subtitle="more leads" highlight />
                <OutputCard icon={<AutoAwesomeIcon />} title="3x" subtitle="search visibility" highlight />
                <OutputCard icon={<CheckCircleOutlineIcon />} title="Credibility" subtitle="Prospects vet you before calling." />
              </Stack>
            </Box>

          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

function ChannelCard({ icon, title, subtitle, color }: { icon: string, title: string, subtitle: string, color: string }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: { xs: 1.5, sm: 2 }, bgcolor: 'background.paper', borderRadius: { xs: 2.5, sm: 3 }, border: '1px solid', borderColor: 'divider', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
      <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 800, fontSize: '0.9rem', flexShrink: 0 }}>
        {icon}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="subtitle2" fontWeight={700} sx={{ color: 'text.primary', fontSize: '0.88rem' }}>{title}</Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.75rem' }}>{subtitle}</Typography>
      </Box>
    </Box>
  );
}

function OutputCard({ title, subtitle, highlight, icon }: { title: string, subtitle: string, highlight?: boolean, icon?: React.ReactNode }) {
  return (
    <Box sx={{ 
      p: { xs: 2, sm: 2.5, md: 3 }, 
      bgcolor: 'background.paper', 
      borderRadius: { xs: 3, sm: 4 }, 
      boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)',
      border: '1px solid',
      borderColor: highlight ? '#4f46e5' : 'divider'
    }}>
      <Typography variant="h5" fontWeight={900} sx={{ color: highlight ? '#4f46e5' : 'text.primary', mb: 0.25, display: 'flex', alignItems: 'center', gap: 1, fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 1, fontSize: { xs: '0.825rem', sm: '0.875rem' } }}>
        {highlight && <Box component="span" sx={{ color: '#4f46e5', display: 'flex', '& svg': { fontSize: '1.1rem' } }}>{icon}</Box>}
        {subtitle}
      </Typography>
    </Box>
  );
}

