import { Box, Card, CardContent, Container, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function ProductCategories() {
  const config = useSiteConfig();

  return (
    <Box id="products" component="section" sx={{ py: 6, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Product Categories
        </Typography>
        <Grid container spacing={2}>
          {config.services.map((s) => (
            <Grid item xs={12} sm={6} md={3} key={s.title}>
              <Card>
                <CardContent>
                  <Typography variant="h4" sx={{ mb: 1 }}>
                    📺
                  </Typography>
                  <Typography variant="h6">{s.title}</Typography>
                  {s.description && (
                    <Typography variant="body2" color="text.secondary">
                      {s.description}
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
