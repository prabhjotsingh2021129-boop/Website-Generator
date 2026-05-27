import { Box, Card, CardContent, Container, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function CategoriesGrid() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { categories?: string[] };
  const categories =
    meta?.categories ?? config.services.map((s) => s.title);

  return (
    <Box id="categories" component="section" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Shop by Category
        </Typography>
        <Grid container spacing={2}>
          {categories.map((cat) => (
            <Grid item xs={6} sm={4} md={3} key={cat}>
              <Card sx={{ textAlign: 'center', bgcolor: 'grey.50' }}>
                <CardContent>
                  <Typography variant="h3">🛍️</Typography>
                  <Typography fontWeight={600}>{cat}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
