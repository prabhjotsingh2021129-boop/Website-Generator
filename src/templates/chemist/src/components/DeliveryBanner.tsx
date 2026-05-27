import { Alert, Container } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function DeliveryBanner() {
  const config = useSiteConfig();
  const meta = config.templateMeta as {
    deliveryAvailable?: boolean;
    prescriptionRequired?: boolean;
  } | undefined;

  if (!meta?.deliveryAvailable && !meta?.prescriptionRequired) return null;

  return (
    <Container maxWidth="lg" sx={{ pt: 2 }}>
      <Alert severity="info" variant="filled">
        {meta.deliveryAvailable && 'Free home delivery on orders above ₹500. '}
        {meta.prescriptionRequired && 'Valid prescription required for scheduled medicines.'}
      </Alert>
    </Container>
  );
}
