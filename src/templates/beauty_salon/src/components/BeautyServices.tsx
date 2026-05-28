import { Box, Container, Grid, Typography, Paper, alpha } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { scaleUp } from '@shared/theme/animations';
import SpaIcon from '@mui/icons-material/Spa';

export function BeautyServices() {
  const config = useSiteConfig();

  return (
    <Box component="section" id="services" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} gutterBottom textAlign="center" sx={{ fontFamily: '"Playfair Display", "Georgia", serif', mb: 6 }}>
          Skincare & Services
        </Typography>
        <Grid container spacing={3}>
          {config.services.map((s, idx) => (
            <Grid item xs={12} sm={6} md={4} key={s.title} sx={{ animation: `${scaleUp} 0.5s ease-out ${idx * 0.1}s both` }}>
              <Paper 
                elevation={0}
                sx={{ 
                  p: 4, 
                  height: '100%',
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.3s ease',
                  textAlign: 'center',
                  '&:hover': {
                    borderColor: 'secondary.main',
                    boxShadow: (theme) => `0 12px 24px -8px ${alpha(theme.palette.secondary.main, 0.2)}`,
                    transform: 'translateY(-4px)'
                  }
                }}
              >
                <SpaIcon sx={{ fontSize: 40, color: 'secondary.main', mb: 2, opacity: 0.8 }} />
                <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>{s.title}</Typography>
                {s.description && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
                    {s.description}
                  </Typography>
                )}
                {s.price && (
                  <Typography variant="h6" color="primary.main" fontWeight={800}>
                    {s.price}
                  </Typography>
                )}
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
