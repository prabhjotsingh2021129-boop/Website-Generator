import { Box, Container, Typography, useTheme } from '@mui/material';
import { BusinessTypeGrid } from '@/components/business/BusinessTypeGrid';

export function TemplatesPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', pt: 12, pb: 16, position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Glow Decorations */}
      <Box sx={{ position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)', width: '80%', height: '500px', background: isDark ? 'radial-gradient(circle, rgba(79, 70, 229, 0.15) 0%, transparent 70%)' : 'radial-gradient(circle, rgba(79, 70, 229, 0.08) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none', zIndex: 0 }} />

      <Container maxWidth="md" sx={{ textAlign: 'center', mb: 10, position: 'relative', zIndex: 1 }}>
        <Typography 
          variant="h2" 
          fontWeight={900} 
          gutterBottom
          sx={{
            fontSize: { xs: '3rem', md: '4.5rem' },
            letterSpacing: '-0.04em',
            mb: 3,
            background: isDark ? 'linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%)' : 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Select a Template
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary" 
          sx={{ 
            fontWeight: 400, 
            maxWidth: '650px', 
            mx: 'auto', 
            lineHeight: 1.6,
            fontSize: '1.25rem'
          }}
        >
          Choose a business category below to start building your fully responsive, conversion-optimized website in seconds.
        </Typography>
      </Container>
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 }, position: 'relative', zIndex: 1 }}>
        <BusinessTypeGrid />
      </Container>
    </Box>
  );
}
