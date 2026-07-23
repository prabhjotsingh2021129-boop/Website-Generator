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
        minHeight: { xs: '86vh', md: '90vh' },
        display: 'flex',
        alignItems: 'center',
        pt: { xs: 4, md: 6 }, pb: { xs: 8, md: 12 },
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
        <Stack spacing={2.5} sx={{ animation: `${fadeInUp} 0.8s ease-out both` }}>
          <Box sx={{ width: 68, height: 68, borderRadius: '50%', bgcolor: alpha('#ffffff', 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <MedicalServicesIcon sx={{ fontSize: 34 }} />
          </Box>
          <Typography variant="h1" component="h1" fontWeight={800} sx={{ fontSize: { xs: '2.2rem', md: '3.25rem' }, lineHeight: 1.08 }}>
            {config.businessName}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 500, color: 'primary.light', animation: `${fadeInUp} 0.8s ease-out 0.2s both`, fontSize: { xs: '1.1rem', md: '1.3rem' } }}>
            {config.ownerName}
          </Typography>
          {config.tagline && <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 400, animation: `${fadeInUp} 0.8s ease-out 0.3s both`, fontSize: { xs: '1rem', md: '1.1rem' } }}>{config.tagline}</Typography>}
          {meta?.consultationFee && (
            <Box sx={{ animation: `${fadeInUp} 0.8s ease-out 0.4s both` }}>
              <Typography variant="subtitle1" sx={{ display: 'inline-block', px: 1.6, py: 0.8, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2, fontWeight: 600, fontSize: '0.92rem' }}>
                Consultation from {meta.consultationFee}
              </Typography>
            </Box>
          )}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 2, animation: `${fadeIn} 1s ease-out 0.6s both` }}>
            <Button variant="contained" color="secondary" size="large" href={telLink(config.phone)} sx={{ px: 3.5, py: 1.1, fontSize: '0.95rem', borderRadius: 8, boxShadow: '0 8px 24px rgba(236, 72, 153, 0.4)' }}>
              Book Appointment
            </Button>
            <Button variant="outlined" size="large" sx={{ px: 3.5, py: 1.1, fontSize: '0.95rem', borderRadius: 8, color: '#fff', borderColor: '#fff', '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }} href={whatsappLink(wa)}>
              WhatsApp Clinic
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
