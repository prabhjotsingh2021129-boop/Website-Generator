import { Box, Container, List, ListItem, ListItemText, Typography, Paper } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { TimingsTable } from '@shared/components/TimingsTable';

export function DoctorServices() {
  const config = useSiteConfig();

  return (
    <Box id="services" component="section" sx={{ py: 6, bgcolor: 'grey.50' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Consultation & Services
        </Typography>
        <Paper variant="outlined">
          <List>
            {config.services.map((s) => (
              <ListItem key={s.title} divider>
                <ListItemText primary={s.title} secondary={s.description} />
                {s.price && <Typography fontWeight={600}>{s.price}</Typography>}
              </ListItem>
            ))}
          </List>
        </Paper>
        <Box sx={{ mt: 4 }}>
          <TimingsTable timings={config.timings} title="Consultation Hours" />
        </Box>
      </Container>
    </Box>
  );
}
