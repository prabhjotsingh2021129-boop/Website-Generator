import { Box, Button, Container, Stack, Typography } from '@mui/material';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink, whatsappLink } from '@shared/utils/links';

export function DoctorHero() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { consultationFee?: string } | undefined;
  const wa = config.whatsapp || config.phone;

  return (
    <Box
      id="home"
      component="section"
      sx={{
        py: { xs: 8, md: 10 },
        bgcolor: 'primary.main',
        color: '#fff',
        backgroundImage: config.heroImageUrl
          ? `linear-gradient(rgba(13,71,161,.88), rgba(13,71,161,.88)), url(${config.heroImageUrl}) center/cover`
          : undefined,
      }}
    >
      <Container maxWidth="lg">
        <MedicalServicesIcon sx={{ fontSize: 48 }} />
        <Typography variant="h3" component="h1" fontWeight={700}>
          {config.businessName}
        </Typography>
        <Typography variant="h6" sx={{ mt: 1 }}>
          {config.ownerName}
        </Typography>
        {config.tagline && <Typography sx={{ mt: 2, opacity: 0.9 }}>{config.tagline}</Typography>}
        {meta?.consultationFee && (
          <Typography variant="subtitle1" sx={{ mt: 2, fontWeight: 600 }}>
            Consultation from {meta.consultationFee}
          </Typography>
        )}
        <Stack direction="row" spacing={2} sx={{ mt: 3 }} flexWrap="wrap">
          <Button variant="contained" color="secondary" href={telLink(config.phone)}>
            Book Appointment
          </Button>
          <Button variant="outlined" sx={{ color: '#fff', borderColor: '#fff' }} href={whatsappLink(wa)}>
            WhatsApp Clinic
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
