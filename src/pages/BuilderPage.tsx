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
  useTheme,
} from '@mui/material';
import { useParams, useSearchParams } from 'react-router-dom';
import { getBusinessType } from '@/config/businessTypes';
import type { BusinessTypeId, SiteConfig } from '@/types/siteConfig';
import { useSiteStore } from '@/state/useSiteStore';
import { SiteForm } from '@/components/form/SiteForm';
import { PreviewPanel } from '@/components/preview/PreviewPanel';
import { DownloadPanel } from '@/components/download/DownloadPanel';
import { BUSINESS_TYPE_IDS } from '@/config/businessTypes';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { useAuth } from '@/features/auth/AuthContext';
import { getProjectById } from '@/services/api/billingApi';
import { getTemplateMetaDefaults } from '@/data/templateMetaDefaults';
import { fetchChatPreview } from '@/services/api/chatPreviewApi';

export function BuilderPage() {
  const { businessType: paramType } = useParams<{ businessType: string }>();
  const [searchParams] = useSearchParams();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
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
    const chatPreviewToken = searchParams.get('chatPreview');
    const projectType = searchParams.get('projectType');
    const templateId = searchParams.get('templateId');
    if (
      config &&
      ((projectType && config.projectType !== projectType) ||
        (templateId && config.templateMeta?.selectedTemplateId !== templateId))
    ) {
      const nextProjectType = (projectType as SiteConfig['projectType']) ?? config.projectType;
      const templateMetaDefaults = getTemplateMetaDefaults(nextProjectType);
      setConfig({
        ...config,
        projectType: nextProjectType,
        templateMeta: {
          ...templateMetaDefaults,
          ...(config.templateMeta ?? {}),
          ...(templateId ? { selectedTemplateId: templateId } : {}),
        },
      });
    }
    if (chatPreviewToken) {
      void (async () => {
        try {
          const preview = await fetchChatPreview(chatPreviewToken);
          const loadedConfig = preview.configData as SiteConfig;
          setConfig({
            ...loadedConfig,
            projectType: (projectType as SiteConfig['projectType']) ?? loadedConfig.projectType ?? 'website',
            templateMeta: {
              ...getTemplateMetaDefaults(
                (projectType as SiteConfig['projectType']) ?? loadedConfig.projectType ?? 'website',
              ),
              ...(loadedConfig.templateMeta ?? {}),
              ...(templateId ? { selectedTemplateId: templateId } : {}),
            },
          });
          setServerProjectId(null);
        } catch {
          // no-op: fallback to current local store
        }
      })();
      return;
    }

    if (!projectId || !user) return;
    void (async () => {
      try {
        const project = await getProjectById(projectId);
        const loadedConfig = (project.data ?? project.configData) as SiteConfig;
        setConfig({
          ...loadedConfig,
          templateMeta: {
            ...getTemplateMetaDefaults(loadedConfig.projectType),
            ...(loadedConfig.templateMeta ?? {}),
          },
        });
        setServerProjectId(projectId);
      } catch {
        // no-op: fallback to current local store
      }
    })();
  }, [searchParams, user, setConfig, setServerProjectId, config]);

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
    <Container maxWidth={false} sx={{ py: { xs: 2, md: 3 }, px: { xs: 1.5, sm: 2, md: 3 } }}>
      <Box sx={{ 
        mb: { xs: 2.5, md: 4 }, 
        p: { xs: 2.5, sm: 3, md: 4 }, 
        borderRadius: { xs: '18px', sm: '24px' }, 
        bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
        border: '1px solid',
        borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)',
        boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05), 0 4px 6px -4px rgba(0,0,0,0.02)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle background decoration */}
        <Box sx={{ position: 'absolute', top: '-50%', right: '-10%', width: 300, height: 300, bgcolor: 'rgba(79,70,229,0.04)', borderRadius: '50%', filter: 'blur(40px)' }} />
        
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'stretch', md: 'center' }}
          gap={2}
          sx={{ position: 'relative', zIndex: 1 }}
        >
          <Box>
            <Typography variant="h4" fontWeight={900} sx={{ 
              background: isDark ? 'linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%)' : 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 0.5,
              fontSize: { xs: '1.45rem', sm: '2rem', md: '2.4rem' },
              letterSpacing: '-0.02em'
            }}>
              {meta?.label ?? businessType} Builder
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ fontSize: { xs: '0.88rem', sm: '1rem' }, lineHeight: 1.5 }}>
              Enter your customer&apos;s business details below, preview the site, then publish and share the live link.
            </Typography>
          </Box>

          <ToggleButtonGroup
            exclusive
            value={mobileView}
            onChange={(_, v) => v && setMobileView(v)}
            size="small"
            sx={{
              display: { xs: 'flex', md: 'none' },
              width: '100%',
              bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
              p: 0.5,
              borderRadius: '999px',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
              '& .MuiToggleButton-root': {
                flex: 1,
                borderRadius: '999px !important',
                border: 'none',
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'none',
                py: 0.8,
                color: isDark ? 'rgba(255,255,255,0.7)' : 'text.secondary',
                '&.Mui-selected': {
                  bgcolor: '#4f46e5 !important',
                  color: '#ffffff !important',
                  boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                },
              },
            }}
          >
            <ToggleButton value="form">Edit Details Form</ToggleButton>
            <ToggleButton value="preview">Live Website Preview</ToggleButton>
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
              onSuccess={(message) =>
                setSnack({
                  open: true,
                  message: message ?? 'Project published successfully!',
                  severity: 'success',
                })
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
          <Box sx={{ 
            borderRadius: 6, 
            overflow: 'hidden', 
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
            bgcolor: '#0f172a',
            transition: 'all 0.3s ease'
          }}>
            <ErrorBoundary title="Preview failed to load">
              <PreviewPanel />
            </ErrorBoundary>
          </Box>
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
