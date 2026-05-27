import { Box, Card, CardContent, Container, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function TreatmentsSection() {
  const config = useSiteConfig();

  return (
    <Box id="treatments" component="section" sx={{ py: 6, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Treatments
        </Typography>
        <Grid container spacing={2}>
          {config.services.map((s) => (
            <Grid item xs={12} sm={6} key={s.title}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="h6">🦷 {s.title}</Typography>
                  {s.description && (
                    <Typography variant="body2" color="text.secondary">
                      {s.description}
                    </Typography>
                  )}
                  {s.price && (
                    <Typography color="primary" fontWeight={600} sx={{ mt: 1 }}>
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
