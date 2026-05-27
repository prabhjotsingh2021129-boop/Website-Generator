import { Alert, Box, Container } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useSiteStore } from '@/state/useSiteStore';
import { TemplatePreview } from '@/templates/previewRegistry';
import { BUSINESS_TYPE_IDS } from '@/config/businessTypes';
import type { BusinessTypeId } from '@/types/siteConfig';
import { getSampleConfig } from '@/data/sampleData';

export function PreviewPage() {
  const { businessType } = useParams<{ businessType: string }>();
  const config = useSiteStore((s) => s.config);

  if (!businessType || !BUSINESS_TYPE_IDS.includes(businessType as BusinessTypeId)) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">Invalid business type for preview.</Alert>
      </Container>
    );
  }

  const previewConfig =
    config?.businessType === businessType ? config : getSampleConfig(businessType as BusinessTypeId);

  return (
    <Box sx={{ height: '100vh', overflow: 'auto' }}>
      <TemplatePreview config={previewConfig} />
    </Box>
  );
}
