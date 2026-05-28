import { Box, Container, Typography, alpha } from '@mui/material';
import { BusinessTypeGrid } from '@/components/business/BusinessTypeGrid';

export function HomePage() {
  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <Box 
        sx={{ 
          pt: { xs: 8, md: 12 }, 
          pb: { xs: 6, md: 10 }, 
          background: (theme) => `linear-gradient(180deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${theme.palette.background.default} 100%)`,
          textAlign: 'center',
          px: 2
        }}
      >
        <Container maxWidth="md">
          <Typography 
            variant="h2" 
            fontWeight={800} 
            gutterBottom
            sx={{
              fontSize: { xs: '2.5rem', md: '3.75rem' },
              lineHeight: 1.2,
              mb: 3,
              color: 'text.primary'
            }}
          >
            Build stunning local business websites in seconds
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            paragraph
            sx={{ mb: 4, fontWeight: 400, maxWidth: '800px', mx: 'auto', lineHeight: 1.6 }}
          >
            Select a business category below. Enter details, pick a theme, and preview your fully responsive React website instantly. Download as a ready-to-deploy ZIP file.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pb: 10, px: { xs: 2, md: 3 } }}>
        <BusinessTypeGrid />
      </Container>
    </Box>
  );
}
