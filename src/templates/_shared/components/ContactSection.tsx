import { Box, Button, Container, Grid, Link, Stack, Typography, Paper } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useSiteConfig } from '../context/SiteConfigContext';
import { fullAddress, telLink, whatsappLink } from '../utils/links';
import { safeEmbedUrl, safeLinkUrl } from '@/utils/safeUrl';
import { TimingsTable } from './TimingsTable';
import { fadeInUp, scaleUp } from '../theme/animations';
import { BottomMarquee } from './BottomMarquee';
import { ScrollReveal } from './ScrollReveal';

export function ContactSection() {
  const config = useSiteConfig();
  const wa = config.whatsapp || config.phone;
  // Stored configs can predate URL validation, so re-check before rendering.
  const mapsLink = safeLinkUrl(config.googleMapsLink);
  const mapEmbed = safeEmbedUrl(config.mapEmbedUrl);

  return (
    <>
      <BottomMarquee />
      <ScrollReveal staggerChildren={false}>
      <Box component="section" id="contact" sx={{ py: { xs: 8, md: 11 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" component="h2" textAlign="center" gutterBottom fontWeight={800} sx={{ mb: 4, fontSize: { xs: '1.9rem', md: '2.5rem' } }}>
          Contact Us
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={5} sx={{ animation: `${fadeInUp} 0.6s ease-out both` }}>
            <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3.5 }, height: '100%', borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: '0 28px 56px -42px rgb(0 0 0 / 0.45)' }}>
              <Stack spacing={3}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box sx={{ color: 'primary.main', mt: 0.5 }}>
                    <LocationOnIcon fontSize="medium" />
                  </Box>
                  <Typography variant="body1" sx={{ fontSize: '1rem' }}>{fullAddress(config)}</Typography>
                </Stack>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ color: 'primary.main' }}>
                    <PhoneIcon fontSize="medium" />
                  </Box>
                  <Link href={telLink(config.phone)} underline="hover" sx={{ fontSize: '1rem', fontWeight: 500 }}>
                    {config.phone}
                  </Link>
                </Stack>
                {config.email && (
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ color: 'primary.main' }}>
                      <EmailIcon fontSize="medium" />
                    </Box>
                    <Link href={`mailto:${config.email}`} underline="hover" sx={{ fontSize: '1rem', fontWeight: 500 }}>
                      {config.email}
                    </Link>
                  </Stack>
                )}
                <Stack direction="row" spacing={2} flexWrap="wrap" sx={{ pt: 2 }}>
                  <Button variant="contained" href={telLink(config.phone)} startIcon={<PhoneIcon />} sx={{ px: 3, py: 1.1, borderRadius: 999 }}>
                    Call Now
                  </Button>
                  <Button
                    variant="contained"
                    href={whatsappLink(wa)}
                    target="_blank"
                    rel="noreferrer"
                    startIcon={<WhatsAppIcon />}
                    sx={{ px: 3, py: 1.1, borderRadius: 999, bgcolor: '#25D366', color: '#fff', '&:hover': { bgcolor: '#1da851' } }}
                  >
                    WhatsApp
                  </Button>
                </Stack>
                {mapsLink && (
                  <Button href={mapsLink} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start' }}>
                    Open in Google Maps
                  </Button>
                )}
              </Stack>
              <Box sx={{ mt: 4, pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
                <TimingsTable timings={config.timings} />
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} md={7} sx={{ animation: `${scaleUp} 0.6s ease-out 0.2s both` }}>
            {mapEmbed ? (
              <Box
                component="iframe"
                title="Map"
                src={mapEmbed}
                // The frame holds third-party content on our own origin: deny top-level
                // navigation and downloads, and send no referrer.
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                referrerPolicy="no-referrer"
                sx={{ width: '100%', height: '100%', minHeight: 420, border: 0, borderRadius: 4, boxShadow: '0 28px 56px -36px rgb(0 0 0 / 0.35)' }}
                loading="lazy"
              />
            ) : (
              <Box
                sx={{
                  height: '100%',
                  minHeight: 400,
                  bgcolor: 'grey.100',
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px dashed',
                  borderColor: 'divider'
                }}
              >
                <Typography color="text.secondary">Add a map embed URL in settings</Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
      </ScrollReveal>
    </>
  );
}
