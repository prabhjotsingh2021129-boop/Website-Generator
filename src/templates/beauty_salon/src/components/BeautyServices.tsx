import { Box, Container, Grid, Typography, Paper } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function BeautyServices() {
  const config = useSiteConfig();

  return (
    <Box component="section" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h5" fontWeight={600} gutterBottom textAlign="center">
          Skincare & Services
        </Typography>
        <Grid container spacing={2}>
          {config.services.map((s) => (
            <Grid item xs={12} sm={6} key={s.title}>
              <Paper sx={{ p: 2 }}>
                <Typography fontWeight={600}>{s.title}</Typography>
                {s.price && <Typography color="primary">{s.price}</Typography>}
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
