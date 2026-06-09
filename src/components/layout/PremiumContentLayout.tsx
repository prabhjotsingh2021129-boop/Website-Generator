import { Box, Container, Typography, Breadcrumbs, Link as MuiLink, useTheme } from '@mui/material';
import { Link } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

interface PremiumContentLayoutProps {
  title: string;
  subtitle?: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

export function PremiumContentLayout({ title, subtitle, lastUpdated, children }: PremiumContentLayoutProps) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      pt: { xs: 12, md: 16 }, 
      pb: { xs: 8, md: 12 },
      bgcolor: 'background.default',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background glow effects */}
      <Box sx={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: '100vw', height: '600px',
        background: isDark 
          ? 'radial-gradient(ellipse at top, rgba(79,70,229,0.15), transparent 70%)'
          : 'radial-gradient(ellipse at top, rgba(79,70,229,0.05), transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header Section */}
        <Box sx={{ mb: { xs: 6, md: 10 }, textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
          <Breadcrumbs 
            separator={<NavigateNextIcon fontSize="small" />} 
            aria-label="breadcrumb"
            sx={{ justifyContent: 'center', display: 'flex', mb: 4, '& .MuiBreadcrumbs-ol': { justifyContent: 'center' } }}
          >
            <MuiLink component={Link} to="/" color="inherit" underline="hover">Home</MuiLink>
            <Typography color="text.primary">{title}</Typography>
          </Breadcrumbs>
          
          <Typography 
            variant="h2" 
            fontWeight={800} 
            gutterBottom
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              letterSpacing: '-0.02em',
              mb: 2
            }}
          >
            {title}
          </Typography>
          
          {subtitle && (
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400, mb: 2 }}>
              {subtitle}
            </Typography>
          )}

          {lastUpdated && (
            <Typography variant="body2" color="text.disabled" sx={{ mt: 3 }}>
              Last updated: {lastUpdated}
            </Typography>
          )}
        </Box>

        {/* Content Section with Glassmorphic Container */}
        <Box sx={{
          bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#ffffff',
          borderRadius: 4,
          p: { xs: 3, md: 6, lg: 8 },
          boxShadow: isDark ? '0 0 0 1px rgba(255,255,255,0.05), 0 20px 40px -10px rgba(0,0,0,0.5)' : '0 0 0 1px rgba(0,0,0,0.05), 0 20px 40px -10px rgba(0,0,0,0.05)',
          backdropFilter: 'blur(20px)',
          '& h3': { typography: 'h4', fontWeight: 700, mt: 6, mb: 3, letterSpacing: '-0.01em' },
          '& h4': { typography: 'h6', fontWeight: 600, mt: 4, mb: 2 },
          '& p': { typography: 'body1', color: 'text.secondary', lineHeight: 1.8, mb: 3 },
          '& ul': { typography: 'body1', color: 'text.secondary', lineHeight: 1.8, mb: 3, pl: 3 },
          '& li': { mb: 1 },
          '& a': { color: 'primary.main', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } },
        }}>
          {children}
        </Box>
      </Container>
    </Box>
  );
}
