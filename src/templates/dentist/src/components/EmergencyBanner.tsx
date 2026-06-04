import { Box } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink } from '@shared/utils/links';

export function EmergencyBanner() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { emergencyPhone?: string };
  const emergency = meta?.emergencyPhone || config.phone;

  return (
    <Box sx={{ bgcolor: 'error.main', color: '#fff', py: 1, textAlign: 'center', typography: 'body2', fontWeight: 600, letterSpacing: 0.5 }}>
      Dental emergency? Call <a href={telLink(emergency)} style={{ color: '#fff', textDecoration: 'underline' }}>{emergency}</a> — we prioritize urgent cases.
    </Box>
  );
}
