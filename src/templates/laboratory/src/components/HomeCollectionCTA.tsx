import { Alert, Container } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function HomeCollectionCTA() {
  const meta = useSiteConfig().templateMeta as { homeCollection?: boolean };
  if (!meta?.homeCollection) return null;
  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Alert severity="success" variant="filled">
        Free home sample collection available — reports on WhatsApp & pickup at lab.
      </Alert>
    </Container>
  );
}
