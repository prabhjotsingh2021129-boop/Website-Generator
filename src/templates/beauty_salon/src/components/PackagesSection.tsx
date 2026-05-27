import { Box, Card, CardContent, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

interface Pkg {
  name: string;
  price: string;
  includes?: string[];
}

export function PackagesSection() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { packages?: Pkg[] };
  const packages = meta?.packages ?? [];

  if (packages.length === 0) return null;

  return (
    <Box id="packages" component="section" sx={{ py: 6, bgcolor: '#fce4ec' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" textAlign="center" color="primary" gutterBottom>
          Packages
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {packages.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p.name}>
              <Card sx={{ border: '2px solid', borderColor: 'primary.light' }}>
                <CardContent>
                  <Typography variant="h6">{p.name}</Typography>
                  <Typography variant="h5" color="primary" fontWeight={700}>
                    {p.price}
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={0.5} sx={{ mt: 2 }}>
                    {p.includes?.map((i) => (
                      <Chip key={i} label={i} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
