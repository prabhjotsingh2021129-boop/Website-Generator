import { Box, Button, Container, Grid, Link, Stack, Typography } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useSiteConfig } from '../context/SiteConfigContext';
import { fullAddress, telLink, whatsappLink } from '../utils/links';
import { TimingsTable } from './TimingsTable';

export function ContactSection() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;

  return (
    <Box component="section" id="contact" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" gutterBottom fontWeight={700}>
          Contact Us
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1} alignItems="flex-start">
                <LocationOnIcon color="primary" />
                <Typography>{fullAddress(config)}</Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <PhoneIcon color="primary" />
                <Link href={telLink(config.phone)}>{config.phone}</Link>
              </Stack>
              {config.email && (
                <Stack direction="row" spacing={1} alignItems="center">
                  <EmailIcon color="primary" />
                  <Link href={`mailto:${config.email}`}>{config.email}</Link>
                </Stack>
              )}
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button variant="contained" href={telLink(config.phone)} startIcon={<PhoneIcon />}>
                  Call Now
                </Button>
                <Button
                  variant="contained"
                  color="success"
                  href={whatsappLink(wa)}
                  target="_blank"
                  rel="noreferrer"
                  startIcon={<WhatsAppIcon />}
                  sx={{ bgcolor: '#25D366', '&:hover': { bgcolor: '#1da851' } }}
                >
                  WhatsApp
                </Button>
              </Stack>
              {config.googleMapsLink && (
                <Button href={config.googleMapsLink} target="_blank" rel="noreferrer">
                  Open in Google Maps
                </Button>
              )}
            </Stack>
            <Box sx={{ mt: 3 }}>
              <TimingsTable timings={config.timings} />
            </Box>
          </Grid>
          <Grid item xs={12} md={7}>
            {config.mapEmbedUrl ? (
              <Box
                component="iframe"
                title="Map"
                src={config.mapEmbedUrl}
                sx={{ width: '100%', height: 320, border: 0, borderRadius: 2 }}
                loading="lazy"
              />
            ) : (
              <Box
                sx={{
                  height: 320,
                  bgcolor: 'grey.200',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography color="text.secondary">Add a map embed URL in settings</Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
