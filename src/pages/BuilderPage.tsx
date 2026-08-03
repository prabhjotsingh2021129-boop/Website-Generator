import { useLayoutEffect, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Container,
  Snackbar,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useTheme,
} from '@mui/material';
import EditNoteIcon from '@mui/icons-material/EditNote';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import StyleIcon from '@mui/icons-material/Style';
import WebIcon from '@mui/icons-material/Web';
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
  const hydratedProjectIdRef = useRef<string | null>(null);
  const hydratedChatPreviewTokenRef = useRef<string | null>(null);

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

  const projectId = searchParams.get('projectId');
  const chatPreviewToken = searchParams.get('chatPreview');
  const projectType = searchParams.get('projectType');
  const templateId = searchParams.get('templateId');

  useLayoutEffect(() => {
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
      if (hydratedChatPreviewTokenRef.current === chatPreviewToken) return;
      hydratedChatPreviewTokenRef.current = chatPreviewToken;
      hydratedProjectIdRef.current = null;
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
    if (hydratedProjectIdRef.current === projectId) return;
    hydratedProjectIdRef.current = projectId;
    hydratedChatPreviewTokenRef.current = null;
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
  }, [projectId, chatPreviewToken, projectType, templateId, user, setConfig, setServerProjectId]);

  const meta = paramType ? getBusinessType(paramType) : undefined;
  const currentProjectTypeLabel =
    config?.projectType === 'business-card'
      ? 'Digital Business Card'
      : config?.projectType === 'mini-site'
      ? 'Mini Website'
      : 'Full Website';

  const currentTemplateName =
    typeof config?.templateMeta?.selectedTemplateId === 'string'
      ? config.templateMeta.selectedTemplateId
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ')
      : 'Standard Card';

  if (!paramType || !isValidType) {
    return (
      <Container maxWidth={false} sx={{ py: 4 }}>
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
    <Container maxWidth={false} sx={{ py: { xs: 2.5, md: 4 }, px: { xs: 2, sm: 3, md: 4 } }}>
      {/* Modern Glassmorphic Builder Header */}
      <Box
        sx={{
          mb: { xs: 2.5, md: 4 },
          p: { xs: 2.5, sm: 3.5, md: 4 },
          borderRadius: { xs: 4, sm: 6 },
          bgcolor: isDark ? 'rgba(15, 23, 42, 0.65)' : '#ffffff',
          backdropFilter: 'blur(16px)',
          border: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
          boxShadow: isDark
            ? '0 20px 40px -15px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)'
            : '0 20px 40px -15px rgba(0,0,0,0.06), 0 4px 6px -4px rgba(0,0,0,0.02)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Ambient Glow Background Orbs */}
        <Box
          sx={{
            position: 'absolute',
            top: '-60%',
            right: '-10%',
            width: 380,
            height: 380,
            bgcolor: isDark ? 'rgba(79, 70, 229, 0.12)' : 'rgba(79, 70, 229, 0.06)',
            borderRadius: '50%',
            filter: 'blur(60px)',
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '-60%',
            left: '20%',
            width: 320,
            height: 320,
            bgcolor: isDark ? 'rgba(236, 72, 153, 0.08)' : 'rgba(236, 72, 153, 0.04)',
            borderRadius: '50%',
            filter: 'blur(50px)',
            pointerEvents: 'none',
          }}
        />

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'stretch', md: 'center' }}
          gap={2.5}
          sx={{ position: 'relative', zIndex: 1 }}
        >
          <Box>
            {/* Meta Tags Row */}
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" sx={{ mb: 1.25, gap: 1 }}>
              <Chip
                icon={<WebIcon sx={{ fontSize: '15px !important', color: '#4f46e5 !important' }} />}
                label={currentProjectTypeLabel}
                size="small"
                sx={{
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  bgcolor: isDark ? 'rgba(79,70,229,0.18)' : 'rgba(79,70,229,0.08)',
                  color: isDark ? '#a5b4fc' : '#4f46e5',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(79,70,229,0.3)' : 'rgba(79,70,229,0.2)',
                }}
              />
              <Chip
                icon={<StyleIcon sx={{ fontSize: '15px !important', color: '#ec4899 !important' }} />}
                label={currentTemplateName}
                size="small"
                sx={{
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  bgcolor: isDark ? 'rgba(236,72,153,0.15)' : 'rgba(236,72,153,0.08)',
                  color: isDark ? '#f472b6' : '#be185d',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(236,72,153,0.3)' : 'rgba(236,72,153,0.2)',
                }}
              />
              <Chip
                icon={<AutoAwesomeIcon sx={{ fontSize: '14px !important', color: '#10b981 !important' }} />}
                label="Auto-Sync Enabled"
                size="small"
                sx={{
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  bgcolor: isDark ? 'rgba(16,185,129,0.15)' : 'rgba(16,185,129,0.08)',
                  color: isDark ? '#6ee7b7' : '#047857',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(16,185,129,0.3)' : 'rgba(16,185,129,0.2)',
                }}
              />
            </Stack>

            <Typography
              variant="h4"
              fontWeight={900}
              sx={{
                background: isDark
                  ? 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)'
                  : 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 0.5,
                fontSize: { xs: '1.6rem', sm: '2.1rem', md: '2.4rem' },
                letterSpacing: '-0.03em',
              }}
            >
              {meta?.label ?? businessType} Builder
            </Typography>

            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ fontSize: { xs: '0.88rem', sm: '0.95rem' }, lineHeight: 1.5, maxWidth: 720 }}
            >
              Configure business info, contact channels, media assets, and theme settings with instant live preview.
            </Typography>
          </Box>

          {/* Mobile View Switcher */}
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
                gap: 0.75,
                '&.Mui-selected': {
                  bgcolor: '#4f46e5 !important',
                  color: '#ffffff !important',
                  boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                },
              },
            }}
          >
            <ToggleButton value="form">
              <EditNoteIcon fontSize="small" />
              Edit Form
            </ToggleButton>
            <ToggleButton value="preview">
              <VisibilityIcon fontSize="small" />
              Live Preview
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      </Box>

      {/* Main Grid: Form Left, Preview Right */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: { xs: 2.5, md: 3 },
          alignItems: 'start',
        }}
      >
        {/* Form Column */}
        <Box sx={{ display: { xs: mobileView === 'form' ? 'block' : 'none', md: 'block' }, minWidth: 0 }}>
          <SiteForm
            key={businessType}
            onNotify={(message, severity) => setSnack({ open: true, message, severity })}
          />
          <Box sx={{ mt: 3 }}>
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

        {/* Preview Column */}
        <Box
          sx={{
            display: { xs: mobileView === 'preview' ? 'block' : 'none', md: 'block' },
            position: { md: 'sticky' },
            top: 24,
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
