import { Box, Container, List, ListItem, ListItemText, Typography, Paper, Grid } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { TimingsTable } from '@shared/components/TimingsTable';
import { fadeInUp, scaleUp } from '@shared/theme/animations';

export function DoctorServices() {
  const config = useSiteConfig();

  return (
    <Box id="services" component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} gutterBottom textAlign="center" sx={{ mb: 6 }}>
          Consultation & Services
        </Typography>
        <Grid container spacing={6}>
          <Grid item xs={12} md={7} sx={{ animation: `${fadeInUp} 0.6s ease-out both` }}>
            <Paper elevation={0} sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid', borderColor: 'divider', boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)' }}>
              <List disablePadding>
                {config.services.map((s, idx) => (
                  <ListItem key={s.title} divider={idx < config.services.length - 1} sx={{ p: 3 }}>
                    <ListItemText 
                      primary={<Typography variant="h6" fontWeight={700} sx={{ mb: 0.5 }}>{s.title}</Typography>} 
                      secondary={<Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>{s.description}</Typography>} 
                    />
                    {s.price && <Typography fontWeight={800} color="primary.main" sx={{ pl: 2 }}>{s.price}</Typography>}
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
          <Grid item xs={12} md={5} sx={{ animation: `${scaleUp} 0.6s ease-out 0.2s both` }}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'primary.main', color: '#fff' }}>
              <TimingsTable timings={config.timings} title="Consultation Hours" />
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
