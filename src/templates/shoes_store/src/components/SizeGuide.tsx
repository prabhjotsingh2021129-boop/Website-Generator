import { Alert, Container } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function SizeGuide() {
  const meta = useSiteConfig().templateMeta as { sizeGuideNote?: string };
  const note = meta?.sizeGuideNote ?? 'Visit store for fitting — we help you find the right size.';

  return (
    <Container id="size-guide" maxWidth="md" sx={{ py: 4 }}>
      <Alert severity="info" icon={false}>
        <strong>Size guide:</strong> {note}
      </Alert>
    </Container>
  );
}
