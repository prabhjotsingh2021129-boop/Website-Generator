import { Box, Container, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function ChemistAbout() {
  const config = useSiteConfig();

  return (
    <Box component="section" id="about" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" component="h2" gutterBottom fontWeight={700}>
              About {config.businessName}
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              {config.about}
            </Typography>
            <Typography variant="subtitle1" fontWeight={600}>
              — {config.ownerName}, Licensed Chemist
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            {config.features && config.features.length > 0 && (
              <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                {config.features.map((f) => (
                  <Typography component="li" key={f} variant="body1" sx={{ mb: 1 }}>
                    ✓ {f}
                  </Typography>
                ))}
              </Box>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
