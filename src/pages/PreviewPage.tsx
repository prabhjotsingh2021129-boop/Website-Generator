import { useEffect, useState } from 'react';
import { Alert, Box, CircularProgress, Container } from '@mui/material';
import { useParams, useSearchParams } from 'react-router-dom';
import { useSiteStore } from '@/state/useSiteStore';
import { TemplatePreview } from '@/templates/previewRegistry';
import { BUSINESS_TYPE_IDS } from '@/config/businessTypes';
import type { BusinessTypeId, SiteConfig } from '@/types/siteConfig';
import { getSampleConfig } from '@/data/sampleData';
import { fetchChatPreview } from '@/services/api/chatPreviewApi';

export function PreviewPage() {
  const { businessType } = useParams<{ businessType: string }>();
  const [searchParams] = useSearchParams();
  const shareToken = searchParams.get('t') ?? searchParams.get('wa');
  const config = useSiteStore((s) => s.config);

  const [sharedConfig, setSharedConfig] = useState<SiteConfig | null>(null);
  const [shareError, setShareError] = useState<string | null>(null);
  const [shareLoading, setShareLoading] = useState(Boolean(shareToken));

  useEffect(() => {
    if (!shareToken) return;
    let cancelled = false;
    setShareLoading(true);
    setShareError(null);
    fetchChatPreview(shareToken)
      .then((res) => {
        if (!cancelled) setSharedConfig(res.configData);
      })
      .catch(() => {
        if (!cancelled) setShareError('This preview link is invalid or has expired.');
      })
      .finally(() => {
        if (!cancelled) setShareLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [shareToken]);

  if (!businessType || !BUSINESS_TYPE_IDS.includes(businessType as BusinessTypeId)) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">Invalid business type for preview.</Alert>
      </Container>
    );
  }

  if (shareLoading) {
    return (
      <Box sx={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (shareError) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">{shareError}</Alert>
      </Container>
    );
  }

  const previewConfig =
    sharedConfig ??
    (config?.businessType === businessType
      ? config
      : getSampleConfig(businessType as BusinessTypeId));

  return (
    <Box sx={{ height: '100vh', overflow: 'auto' }}>
      <TemplatePreview config={previewConfig} />
    </Box>
  );
}
