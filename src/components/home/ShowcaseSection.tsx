import { Box, Container, Typography, Chip } from '@mui/material';

// Desktop Mockups
const desktopSites = [
  { img: '/mockups/desktop_real_estate.png', title: 'Real Estate', desc: 'monica posada homes • davie, fl' },
  { img: '/mockups/desktop_salon.png', title: 'Salons', desc: 'luna & co. • beverly hills, ca' },
  { img: '/mockups/desktop_cpa.png', title: 'CPAs', desc: 'nexus cpa partners • boston, ma' },
];

// Mobile Mockups
const mobileSites = [
  { img: '/mockups/mobile_electrician.png', title: 'Electricians', desc: 'volt services • austin, tx' },
  { img: '/mockups/mobile_notary.png', title: 'Notaries', desc: 'notary services inc • los angeles, ca' },
  { img: '/mockups/mobile_banquet.png', title: 'Banquet', desc: 'aurora hall • seattle, wa' },
];

const categories = ['All', 'Notaries', 'Real Estate', 'CPAs', 'Cleaning Services', 'Restaurants', 'Insurance', 'Banquet', 'Salons', 'Electricians'];

export function ShowcaseSection() {
  return (
    <Box id="showcase" component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default', overflow: 'hidden', scrollMarginTop: 88 }}>
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Chip 
          label="10,000+ WEBSITES MADE" 
          sx={{ 
            fontWeight: 800, 
            bgcolor: 'rgba(79, 70, 229, 0.1)', 
            color: 'primary.main', 
            fontSize: '0.75rem',
            letterSpacing: '0.05em',
            mb: 3
          }} 
        />
        <Typography variant="h2" fontWeight={800} sx={{ letterSpacing: '-0.02em', color: 'text.primary', maxWidth: 800, lineHeight: 1.15, fontSize: { xs: '1.75rem', sm: '2.4rem', md: '3rem' } }}>
          You've probably visited a SiteGen Pro site. You just didn't know it was us.
        </Typography>

        {/* Categories (Horizontally scrollable on mobile) */}
        <Box sx={{
          display: 'flex',
          gap: 1,
          mt: { xs: 3, md: 4 },
          mx: { xs: -2, sm: 0 },
          px: { xs: 2, sm: 0 },
          overflowX: 'auto',
          pb: 1,
          flexWrap: { xs: 'nowrap', md: 'wrap' },
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
          '&::-webkit-scrollbar': { display: 'none' }
        }}>
          {categories.map((cat, i) => (
            <Chip 
              key={cat} 
              label={cat} 
              sx={{ 
                fontWeight: 700, 
                flexShrink: 0,
                bgcolor: i === 0 ? 'primary.main' : 'background.paper', 
                color: i === 0 ? '#fff' : 'text.primary',
                boxShadow: i === 0 ? '0 4px 12px rgba(79, 70, 229, 0.2)' : 'none',
                border: i === 0 ? 'none' : '1px solid rgba(0,0,0,0.1)',
                '&:hover': { bgcolor: i === 0 ? 'primary.dark' : 'rgba(0,0,0,0.05)' }
              }} 
            />
          ))}
        </Box>
      </Container>

      {/* --- DESKTOP MARQUEE --- */}
      <Box sx={{ position: 'relative', width: '100%', mb: { xs: 6, md: 12 } }}>
        <Box sx={{
          display: 'flex',
          width: 'max-content',
          animation: 'marqueeLeft 40s linear infinite',
          '&:hover': { animationPlayState: 'paused' },
        }}>
          {/* We duplicate the array 4 times to ensure it fills ultra-wide screens and loops seamlessly */}
          {[...desktopSites, ...desktopSites, ...desktopSites, ...desktopSites].map((site, i) => (
            <Box key={i} sx={{ mx: { xs: 1.5, sm: 2.5, md: 3 }, width: { xs: 260, sm: 380, md: 480 } }}>
              <LaptopFrame src={site.img} />
              <Box sx={{ mt: 2, px: 1 }}>
                <Typography variant="subtitle1" fontWeight={700} sx={{ color: 'text.primary', fontSize: { xs: '0.9rem', sm: '1rem' } }}>{site.title}</Typography>
                <Typography variant="caption" color="text.secondary">{site.desc}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* --- MOBILE MARQUEE --- */}
      <Box sx={{ position: 'relative', width: '100%' }}>
        <Box sx={{
          display: 'flex',
          width: 'max-content',
          animation: 'marqueeLeft 30s linear infinite',
          animationDirection: 'reverse',
          '&:hover': { animationPlayState: 'paused' },
        }}>
          {/* We duplicate the array 6 times for mobiles since they are thinner */}
          {[...mobileSites, ...mobileSites, ...mobileSites, ...mobileSites, ...mobileSites, ...mobileSites].map((site, i) => (
            <Box key={i} sx={{ mx: { xs: 1.5, sm: 2.5 }, width: { xs: 130, sm: 160, md: 180 } }}>
              <MobileFrame src={site.img} />
              <Box sx={{ mt: 1.5, px: 0.5, textAlign: 'center' }}>
                <Typography variant="subtitle2" fontWeight={700} sx={{ color: 'text.primary', fontSize: '0.825rem' }}>{site.title}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.68rem' }}>{site.desc}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </Box>
  );
}

// --- CSS DEVICE FRAMES ---

function LaptopFrame({ src }: { src: string }) {
  return (
    <Box sx={{ width: '100%' }}>
      {/* Laptop Screen Body */}
      <Box sx={{ 
        width: '100%', 
        aspectRatio: '16/10', 
        bgcolor: '#1c1917', 
        borderRadius: '12px 12px 0 0', 
        p: '3%', 
        pb: '4%',
        position: 'relative',
        boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)'
      }}>
        {/* Camera Dot */}
        <Box sx={{ position: 'absolute', top: '1.5%', left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: '50%', bgcolor: '#444' }} />
        {/* Screen Content */}
        <Box sx={{ width: '100%', height: '100%', bgcolor: '#fff', borderRadius: '4px', overflow: 'hidden' }}>
          <img src={src} alt="Website mockup" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} loading="lazy" />
        </Box>
      </Box>
      {/* Laptop Base (Keyboard area lip) */}
      <Box sx={{ 
        width: '110%', 
        marginLeft: '-5%', 
        height: { xs: 12, md: 16 }, 
        bgcolor: '#d6d3d1', 
        borderRadius: '0 0 16px 16px',
        borderBottom: '4px solid #a8a29e',
        position: 'relative',
        mt: '-1px'
      }}>
        {/* Trackpad notch */}
        <Box sx={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '15%', height: 4, bgcolor: '#a8a29e', borderRadius: '0 0 4px 4px' }} />
      </Box>
    </Box>
  );
}

function MobileFrame({ src }: { src: string }) {
  return (
    <Box sx={{ 
      width: '100%', 
      aspectRatio: '9/19', 
      bgcolor: '#1c1917', 
      borderRadius: '24px', 
      p: '6px', 
      position: 'relative',
      boxShadow: 'inset 0 0 0 1px #444, 0 20px 25px -5px rgba(0,0,0,0.15), 0 8px 10px -6px rgba(0,0,0,0.1)'
    }}>
      {/* Side Buttons */}
      <Box sx={{ position: 'absolute', left: '-2px', top: '25%', width: '2px', height: '12%', bgcolor: '#444', borderRadius: '2px 0 0 2px' }} />
      <Box sx={{ position: 'absolute', right: '-2px', top: '30%', width: '2px', height: '16%', bgcolor: '#444', borderRadius: '0 2px 2px 0' }} />
      
      {/* Dynamic Island / Notch */}
      <Box sx={{ position: 'absolute', top: '12px', left: '50%', transform: 'translateX(-50%)', width: '26%', height: '14px', bgcolor: '#000', borderRadius: '20px', zIndex: 10, boxShadow: 'inset 0 -1px 2px rgba(255,255,255,0.1)' }} />
      
      {/* Screen Content */}
      <Box sx={{ width: '100%', height: '100%', bgcolor: '#fff', borderRadius: '18px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <img src={src} alt="Mobile website mockup" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', transform: 'scale(1.25)' }} loading="lazy" />
        {/* Subtle Glass Glare */}
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%)', pointerEvents: 'none', transform: 'skewY(-10deg)', transformOrigin: 'top left' }} />
      </Box>
    </Box>
  );
}
