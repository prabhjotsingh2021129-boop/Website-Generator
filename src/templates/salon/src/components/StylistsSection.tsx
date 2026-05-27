import { Avatar, Box, Card, CardContent, Container, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function StylistsSection() {
  const config = useSiteConfig();
  const stylists = config.features?.length
    ? config.features.map((name) => ({ name, role: 'Senior Stylist' }))
    : [
        { name: config.ownerName, role: 'Lead Stylist' },
        { name: 'Expert Team', role: 'Color & Grooming' },
      ];

  return (
    <Box id="stylists" component="section" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Our Stylists
        </Typography>
        <Grid container spacing={3}>
          {stylists.map((s) => (
            <Grid item xs={12} sm={4} key={s.name}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Avatar sx={{ width: 72, height: 72, mx: 'auto', mb: 1, bgcolor: 'primary.main' }}>
                    {s.name.charAt(0)}
                  </Avatar>
                  <Typography variant="h6">{s.name}</Typography>
                  <Typography color="text.secondary">{s.role}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
