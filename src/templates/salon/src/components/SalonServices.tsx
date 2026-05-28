import { Box, Card, CardContent, Container, Grid, Typography, Button, alpha } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { whatsappLink } from '@shared/utils/links';
import { scaleUp } from '@shared/theme/animations';

export function SalonServices() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box id="services" component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} gutterBottom textAlign="center" sx={{ mb: 6 }}>
          Services Menu
        </Typography>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {config.services.map((s, idx) => (
            <Grid item xs={12} sm={6} md={4} key={s.title} sx={{ animation: `${scaleUp} 0.5s ease-out ${idx * 0.1}s both` }}>
              <Card 
                elevation={0}
                sx={{ 
                  height: '100%',
                  borderTop: 4, 
                  borderColor: 'secondary.main',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: (theme) => `0 12px 24px -8px ${alpha(theme.palette.secondary.main, 0.3)}`
                  }
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>{s.title}</Typography>
                  {s.description && (
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
                      {s.description}
                    </Typography>
                  )}
                  {s.price && (
                    <Typography variant="h6" color="primary.main" fontWeight={800} sx={{ mt: 'auto' }}>
                      {s.price}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box textAlign="center" mt={6}>
          <Button 
            variant="contained" 
            color="secondary"
            size="large"
            href={whatsappLink(wa, 'I want to book a service')}
            sx={{ px: 4, py: 1.5, borderRadius: 8, fontSize: '1.1rem' }}
          >
            Book via WhatsApp
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
