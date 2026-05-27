import { Box, Container, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function TrustSection() {
  const config = useSiteConfig();
  const items = config.features ?? ['Experienced care', 'Patient-first approach', 'Modern clinic'];

  return (
    <Box component="section" sx={{ py: 4, bgcolor: 'primary.dark', color: '#fff' }}>
      <Container maxWidth="lg">
        <Grid container spacing={2} textAlign="center">
          {items.map((item) => (
            <Grid item xs={12} sm={4} key={item}>
              <Typography variant="h6">{item}</Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
