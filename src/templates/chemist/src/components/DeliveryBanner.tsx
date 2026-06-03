import { Box } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function DeliveryBanner() {
  const config = useSiteConfig();
  const meta = config.templateMeta as {
    deliveryAvailable?: boolean;
    prescriptionRequired?: boolean;
  } | undefined;

  if (!meta?.deliveryAvailable && !meta?.prescriptionRequired) return null;

  return (
    <Box sx={{ bgcolor: 'info.main', color: '#fff', py: 1, textAlign: 'center', typography: 'body2', fontWeight: 600, letterSpacing: 0.5 }}>
      {meta.deliveryAvailable && 'Free home delivery on orders above ₹500. '}
      {meta.prescriptionRequired && 'Valid prescription required for scheduled medicines.'}
    </Box>
  );
}
