import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  Button,
} from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { whatsappLink } from '@shared/utils/links';

export function ChemistServices() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box component="section" id="services" sx={{ py: 6, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" gutterBottom fontWeight={700}>
          Medicines & Services
        </Typography>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {config.services.map((s) => (
            <Grid item xs={12} sm={6} md={4} key={s.title}>
              <Card elevation={2} sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {s.title}
                  </Typography>
                  {s.description && (
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {s.description}
                    </Typography>
                  )}
                  {s.price && (
                    <Typography variant="subtitle1" color="primary" fontWeight={600}>
                      {s.price}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="contained"
            size="large"
            href={whatsappLink(wa, 'I want to enquire about medicines.')}
            target="_blank"
            rel="noreferrer"
          >
            Order via WhatsApp
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
