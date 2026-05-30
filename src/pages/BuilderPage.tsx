import { useLayoutEffect, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Snackbar,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import { useParams, useSearchParams } from 'react-router-dom';
import { getBusinessType } from '@/config/businessTypes';
import type { BusinessTypeId } from '@/types/siteConfig';
import { useSiteStore } from '@/state/useSiteStore';
import { SiteForm } from '@/components/form/SiteForm';
import { PreviewPanel } from '@/components/preview/PreviewPanel';
import { DownloadPanel } from '@/components/download/DownloadPanel';
import { BUSINESS_TYPE_IDS } from '@/config/businessTypes';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { useAuth } from '@/features/auth/AuthContext';
import { getProjectById } from '@/services/api/billingApi';

export function BuilderPage() {
  const { businessType: paramType } = useParams<{ businessType: string }>();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const {
    businessType,
    config,
    setBusinessType,
    setConfig,
    setServerProjectId,
  } = useSiteStore();
  const [ready, setReady] = useState(false);
  const [mobileView, setMobileView] = useState<'form' | 'preview'>('form');
  const [snack, setSnack] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const isValidType =
    paramType && BUSINESS_TYPE_IDS.includes(paramType as BusinessTypeId);

  useLayoutEffect(() => {
    if (!isValidType || !paramType) {
      setReady(false);
      return;
    }
    if (businessType !== paramType || !config) {
      setBusinessType(paramType as BusinessTypeId);
    }
    setReady(true);
  }, [paramType, isValidType, businessType, config, setBusinessType]);

  useLayoutEffect(() => {
    const projectId = searchParams.get('projectId');
    if (!projectId || !user) return;
    void (async () => {
      try {
        const project = await getProjectById(projectId);
        setConfig(project.configData);
        setServerProjectId(projectId);
      } catch {
        // no-op: fallback to current local store
      }
    })();
  }, [searchParams, user, setConfig, setServerProjectId]);

  const meta = paramType ? getBusinessType(paramType) : undefined;

  if (!paramType || !isValidType) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error">Invalid business type. Please select from the home page.</Alert>
      </Container>
    );
  }

  if (!ready || !config || businessType !== paramType) {
    return (
      <Container sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container maxWidth={false} sx={{ py: 2, px: { xs: 2, md: 3 } }}>
      <Box sx={{ 
        mb: 3, 
        p: 3, 
        borderRadius: 4, 
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)'
      }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
        >
          <Box>
            <Typography variant="h5" fontWeight={800} sx={{ 
              background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 0.5
            }}>
              {meta?.label ?? businessType} Builder
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter your customer&apos;s business details below, preview the site, then download
              the ZIP
            </Typography>
          </Box>
          <ToggleButtonGroup
            exclusive
            value={mobileView}
            onChange={(_, v) => v && setMobileView(v)}
            size="small"
            sx={{ display: { md: 'none' } }}
          >
            <ToggleButton value="form">Details form</ToggleButton>
            <ToggleButton value="preview">Preview</ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 2,
          alignItems: 'start',
        }}
      >
        <Box sx={{ display: { xs: mobileView === 'form' ? 'block' : 'none', md: 'block' }, minWidth: 0 }}>
          <SiteForm
            key={businessType}
            onNotify={(message, severity) => setSnack({ open: true, message, severity })}
          />
          <Box sx={{ mt: 2 }}>
            <DownloadPanel
              onSuccess={() =>
                setSnack({ open: true, message: 'ZIP downloaded successfully!', severity: 'success' })
              }
              onError={(msg) => setSnack({ open: true, message: msg, severity: 'error' })}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: { xs: mobileView === 'preview' ? 'block' : 'none', md: 'block' },
            position: { md: 'sticky' },
            top: 16,
            minWidth: 0,
          }}
        >
          <ErrorBoundary title="Preview failed to load">
            <PreviewPanel />
          </ErrorBoundary>
        </Box>
      </Box>

      <Snackbar
        open={snack.open}
        autoHideDuration={5000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        message={snack.message}
      />
    </Container>
  );
}
