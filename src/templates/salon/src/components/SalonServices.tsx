import { Box, Card, CardContent, Container, Grid, Typography, Button } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { whatsappLink } from '@shared/utils/links';

export function SalonServices() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box id="services" component="section" sx={{ py: 6, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Services Menu
        </Typography>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          {config.services.map((s) => (
            <Grid item xs={12} sm={6} md={4} key={s.title}>
              <Card sx={{ borderTop: 4, borderColor: 'secondary.main' }}>
                <CardContent>
                  <Typography variant="h6">{s.title}</Typography>
                  {s.description && (
                    <Typography variant="body2" color="text.secondary">
                      {s.description}
                    </Typography>
                  )}
                  {s.price && (
                    <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                      {s.price}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box textAlign="center" mt={4}>
          <Button variant="contained" href={whatsappLink(wa, 'I want to book a service')}>
            Book via WhatsApp
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
