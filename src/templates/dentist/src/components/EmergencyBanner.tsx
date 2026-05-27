import { Alert, Container } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink } from '@shared/utils/links';

export function EmergencyBanner() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { emergencyPhone?: string };
  const emergency = meta?.emergencyPhone || config.phone;

  return (
    <Container maxWidth="lg" sx={{ pt: 2 }}>
      <Alert severity="error" action={<a href={telLink(emergency)}>Call Emergency</a>}>
        Dental emergency? Call {emergency} — we prioritize urgent cases.
      </Alert>
    </Container>
  );
}
