import { Box, Card, CardContent, Container, Grid, Typography, alpha } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { scaleUp } from '@shared/theme/animations';

export function TreatmentsSection() {
  const config = useSiteConfig();

  return (
    <Box id="treatments" component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} gutterBottom textAlign="center" sx={{ mb: 6 }}>
          Our Treatments
        </Typography>
        <Grid container spacing={3}>
          {config.services.map((s, idx) => (
            <Grid item xs={12} sm={6} md={4} key={s.title} sx={{ animation: `${scaleUp} 0.5s ease-out ${idx * 0.1}s both` }}>
              <Card 
                elevation={0} 
                sx={{ 
                  height: '100%', 
                  borderRadius: 4, 
                  border: '1px solid', 
                  borderColor: 'divider',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: (theme) => `0 12px 24px -8px ${alpha(theme.palette.primary.main, 0.2)}`,
                    borderColor: 'primary.main'
                  }
                }}
              >
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="h3" sx={{ mb: 2 }}>🦷</Typography>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>{s.title}</Typography>
                  {s.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
                      {s.description}
                    </Typography>
                  )}
                  {s.price && (
                    <Typography color="primary.main" fontWeight={800} sx={{ mt: 'auto', fontSize: '1.1rem' }}>
                      {s.price}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
