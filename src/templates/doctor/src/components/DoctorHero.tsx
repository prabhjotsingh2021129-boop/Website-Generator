import { Box, Button, Container, Stack, Typography, alpha } from '@mui/material';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';
import { fadeInUp, fadeIn } from '@shared/theme/animations';

export function DoctorHero() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { consultationFee?: string } | undefined;
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        pt: { xs: 4, md: 6 }, pb: { xs: 10, md: 16 },
        bgcolor: 'primary.dark',
        color: '#fff',
        backgroundImage: config.heroImageUrl
          ? `linear-gradient(rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.95)), url(${config.heroImageUrl}) center/cover`
          : 'linear-gradient(135deg, #1e3a8a 0%, #312e81 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Stack spacing={3} sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Box sx={{ width: 80, height: 80, borderRadius: '50%', bgcolor: alpha('#ffffff', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MedicalServicesIcon sx={{ fontSize: 40 }} />
          </Box>
          <Typography variant="h1" component="h1" fontWeight={800} sx={{ fontSize: { xs: '3rem', md: '4.5rem' }, lineHeight: 1.1 }}>
            {config.businessName}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 500, color: 'primary.light', animation: `${fadeInUp} 0.8s ease-out 0.2s both` }}>
            {config.ownerName}
          </Typography>
          {config.tagline && <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 400, animation: `${fadeInUp} 0.8s ease-out 0.3s both` }}>{config.tagline}</Typography>}
          {meta?.consultationFee && (
            <Box sx={{ animation: `${fadeInUp} 0.8s ease-out 0.4s both` }}>
              <Typography variant="subtitle1" sx={{ display: 'inline-block', px: 2, py: 1, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2, fontWeight: 600 }}>
                Consultation from {meta.consultationFee}
              </Typography>
            </Box>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 3, animation: `${fadeIn} 1s ease-out 0.6s both` }}>
            <Button variant="contained" color="secondary" size="large" href={telLink(config.phone)} sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8, boxShadow: '0 8px 24px rgba(236, 72, 153, 0.4)' }}>
              Book Appointment
            </Button>
            <Button variant="outlined" size="large" sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8, color: '#fff', borderColor: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }} href={whatsappLink(wa)}>
              WhatsApp Clinic
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
