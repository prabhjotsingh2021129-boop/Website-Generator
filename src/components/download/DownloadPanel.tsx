import { useState } from 'react';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DownloadIcon from '@mui/icons-material/Download';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { useSiteStore } from '@/state/useSiteStore';
import { siteFormSchema } from '@/schemas/siteFormSchema';
import { useAuth } from '@/features/auth/AuthContext';
import { AuthModal } from '@/features/auth/AuthModal';
import { PaymentDialog } from '@/features/payment/PaymentDialog';
import { InlineErrorBox } from '@/components/common/ActionableErrorAlert';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';
import { ProjectSlugField } from '@/components/download/ProjectSlugField';
import { useProjectSlug } from '@/hooks/useProjectSlug';
import {
  createProjectFromConfig,
  getEntitlement,
  getProjectById,
  publishProject,
  saveProjectDraftFromConfig,
  updateProjectFromConfig,
} from '@/services/api/billingApi';

export function DownloadPanel({
  onSuccess,
  onError,
}: {
  onSuccess: (message?: string) => void;
  onError: (msg: string) => void;
}) {
  const config = useSiteStore((s) => s.config);
  const assets = useSiteStore((s) => s.assets);
  const serverProjectId = useSiteStore((s) => s.serverProjectId);
  const setServerProjectId = useSiteStore((s) => s.setServerProjectId);
  const { user } = useAuth();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [loading, setLoading] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [projectIdForPayment, setProjectIdForPayment] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<FriendlyError | null>(null);
  const [liveUrl, setLiveUrl] = useState<string | null>(null);

  const slugState = useProjectSlug({
    businessName: config?.businessName ?? '',
    projectId: serverProjectId,
    isAuthenticated: Boolean(user),
  });

  if (!config) return null;

  const fileToDataUrl = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ''));
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });

  const findAsset = (field: string) => assets.find((a) => a.configField === field);

  const ensurePersistableConfig = async () => {
    const next = {
      ...config,
      social: { ...(config.social ?? {}) },
      templateMeta: config.templateMeta ? { ...config.templateMeta } : undefined,
      services: config.services ? [...config.services] : [],
      timings: config.timings ? [...config.timings] : [],
      features: config.features ? [...config.features] : [],
      galleryImages: config.galleryImages ? [...config.galleryImages] : [],
    };

    const heroAsset = findAsset('heroImageUrl');
    if (heroAsset?.file) {
      next.heroImageUrl = await fileToDataUrl(heroAsset.file);
    }
    if (typeof next.heroImageUrl === 'string' && next.heroImageUrl.startsWith('blob:')) {
      throw new Error('Please re-upload the hero image before publishing (temporary blob URL detected).');
    }

    const logoAsset = findAsset('logoUrl');
    if (logoAsset?.file) {
      next.logoUrl = await fileToDataUrl(logoAsset.file);
    }
    if (typeof next.logoUrl === 'string' && next.logoUrl.startsWith('blob:')) {
      throw new Error('Please re-upload the logo before publishing (temporary blob URL detected).');
    }

    if (Array.isArray(next.galleryImages)) {
      for (let i = 0; i < next.galleryImages.length; i += 1) {
        const galleryAsset = findAsset(`galleryImages.${i}`);
        if (galleryAsset?.file) {
          next.galleryImages[i] = await fileToDataUrl(galleryAsset.file);
          continue;
        }
        if (typeof next.galleryImages[i] === 'string' && next.galleryImages[i].startsWith('blob:')) {
          throw new Error(
            'Please re-upload all gallery images that were selected from device before publishing.',
          );
        }
      }
    }

    return next;
  };

  const qrImageUrl = liveUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=320x320&format=png&data=${encodeURIComponent(
        liveUrl,
      )}`
    : null;

  const handlePublished = async (projectId: string) => {
    const published = await publishProject(projectId);
    const publishedLiveUrl =
      published.liveUrl ??
      (published.route ? new URL(published.route, window.location.origin).toString() : null);
    if (publishedLiveUrl) {
      setLiveUrl(publishedLiveUrl);
      onSuccess('Project published successfully! Live link is ready.');
      return;
    }
    const latest = await getProjectById(projectId);
    const url = latest.liveUrl ?? `${window.location.origin}/site/${latest.slug ?? latest._id}`;
    setLiveUrl(url);
    if (url) {
      onSuccess('Project published successfully! Live link is ready.');
      return;
    }
    throw new Error('Project published but live URL is missing.');
  };

  const runPublishFlow = async () => {
    const parsed = siteFormSchema.safeParse(config);
    if (!parsed.success) {
      const err: FriendlyError = {
        category: 'download',
        title: 'Form incomplete',
        message: 'Fix required fields in the form (business name, phone, address, etc.) before publishing.',
        canRetry: false,
      };
      setDownloadError(err);
      onError(err.message);
      return;
    }

    if (!slugState.isReady) {
      const err: FriendlyError = {
        category: 'download',
        title: 'URL unavailable',
        message: slugState.errorMessage ?? 'Choose a valid, available URL before publishing.',
        canRetry: false,
      };
      setDownloadError(err);
      onError(err.message);
      return;
    }

    if (!user) {
      setAuthOpen(true);
      return;
    }

    setLoading(true);
    setDownloadError(null);
    setLiveUrl(null);
    try {
      const persistableConfig = await ensurePersistableConfig();
      let projectId = serverProjectId;
      if (!projectId) {
        const project = await createProjectFromConfig(persistableConfig, slugState.slug);
        projectId = project._id;
        setServerProjectId(projectId);
      } else {
        await updateProjectFromConfig(projectId, persistableConfig, slugState.slug);
      }

      const entitlement = await getEntitlement(projectId);
      if (!entitlement || entitlement.status !== 'active') {
        setProjectIdForPayment(projectId);
        setPaymentOpen(true);
        return;
      }

      await handlePublished(projectId);
    } catch (e) {
      const err = getFriendlyError(e, 'server');
      setDownloadError(err);
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const saveAsDraft = async () => {
    const parsed = siteFormSchema.safeParse(config);
    if (!parsed.success) {
      const err: FriendlyError = {
        category: 'download',
        title: 'Form incomplete',
        message: 'Add required business details before saving this project as draft.',
        canRetry: false,
      };
      setDownloadError(err);
      onError(err.message);
      return;
    }

    if (!slugState.isReady) {
      const err: FriendlyError = {
        category: 'download',
        title: 'URL unavailable',
        message: slugState.errorMessage ?? 'Choose a valid, available URL before saving.',
        canRetry: false,
      };
      setDownloadError(err);
      onError(err.message);
      return;
    }

    if (!user) {
      setAuthOpen(true);
      return;
    }
    setLoading(true);
    setDownloadError(null);
    try {
      const persistableConfig = await ensurePersistableConfig();
      let projectId = serverProjectId;
      if (!projectId) {
        const project = await createProjectFromConfig(persistableConfig, slugState.slug);
        projectId = project._id;
        setServerProjectId(projectId);
      }
      await saveProjectDraftFromConfig(projectId, persistableConfig, slugState.slug);
      onSuccess('Project saved as draft. You can publish and pay later from My Projects.');
    } catch (e) {
      const err = getFriendlyError(e, 'server');
      setDownloadError(err);
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: { xs: 4, sm: 6 },
          border: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
          boxShadow: isDark
            ? '0 20px 40px -15px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)'
            : '0 20px 40px -15px rgba(0,0,0,0.05), 0 4px 6px -4px rgba(0,0,0,0.02)',
          bgcolor: isDark ? 'rgba(15, 23, 42, 0.65)' : '#ffffff',
          backdropFilter: 'blur(16px)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Header Title with Launch Icon */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 4px 14px rgba(59, 130, 246, 0.35)',
              }}
            >
              <RocketLaunchIcon />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '-0.02em', color: 'text.primary' }}>
                Ready to Deploy?
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Publish your project and generate a live shareable URL & QR code.
              </Typography>
            </Box>
          </Stack>
          <Chip
            label="1-Click Deployment"
            size="small"
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              fontWeight: 700,
              fontSize: '0.7rem',
              bgcolor: isDark ? 'rgba(59,130,246,0.18)' : 'rgba(59,130,246,0.08)',
              color: '#3b82f6',
              border: '1px solid rgba(59,130,246,0.25)',
            }}
          />
        </Stack>

        {downloadError && (
          <Box sx={{ mb: 3 }}>
            <InlineErrorBox
              error={downloadError}
              onRetry={() => void runPublishFlow()}
            />
          </Box>
        )}

        <ProjectSlugField slugState={slugState} />

        <Stack spacing={2} sx={{ mt: 3 }}>
          <Button
            variant="contained"
            size="large"
            fullWidth
            startIcon={loading ? <CircularProgress size={22} color="inherit" /> : <RocketLaunchIcon />}
            onClick={() => void runPublishFlow()}
            disabled={loading || !slugState.isReady}
            sx={{
              py: 1.5,
              borderRadius: '999px',
              fontWeight: 800,
              fontSize: '1.05rem',
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              boxShadow: '0 6px 20px 0 rgba(139, 92, 246, 0.38)',
              transition: 'all 0.2s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
                boxShadow: '0 8px 24px 0 rgba(139, 92, 246, 0.48)',
                transform: 'translateY(-1px)',
              },
            }}
          >
            Publish & Get Live Link
          </Button>

          <Button
            variant="outlined"
            size="large"
            fullWidth
            startIcon={<BookmarkBorderIcon />}
            onClick={() => void saveAsDraft()}
            disabled={loading || !slugState.isReady}
            sx={{
              py: 1.2,
              borderRadius: '999px',
              fontWeight: 700,
              fontSize: '0.9rem',
              borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)',
              color: 'text.primary',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
              },
            }}
          >
            Save as Draft
          </Button>
        </Stack>

        {/* Live URL Success Box */}
        {liveUrl && (
          <Paper
            elevation={0}
            sx={{
              mt: 3.5,
              p: 2.5,
              borderRadius: 4,
              border: '1px solid',
              borderColor: isDark ? 'rgba(74, 222, 128, 0.35)' : 'rgba(22, 163, 74, 0.35)',
              bgcolor: isDark ? 'rgba(22, 163, 74, 0.1)' : 'rgba(22, 163, 74, 0.05)',
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
              <CheckCircleIcon color="success" />
              <Typography variant="subtitle2" fontWeight={800} color="success.main">
                Live Website Published Successfully!
              </Typography>
            </Stack>

            <TextField
              value={liveUrl}
              fullWidth
              size="small"
              InputProps={{
                readOnly: true,
                sx: { borderRadius: 2, bgcolor: isDark ? 'rgba(0,0,0,0.3)' : '#ffffff', fontFamily: 'monospace' },
              }}
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 2 }}>
              <Button
                fullWidth
                variant="outlined"
                startIcon={<ContentCopyIcon />}
                onClick={() => {
                  void navigator.clipboard.writeText(liveUrl);
                  onSuccess('Live URL copied to clipboard.');
                }}
                sx={{ borderRadius: '999px', fontWeight: 700 }}
              >
                Copy Link
              </Button>
              <Button
                fullWidth
                variant="contained"
                color="success"
                startIcon={<OpenInNewIcon />}
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                sx={{ borderRadius: '999px', fontWeight: 800 }}
              >
                Open Live Site
              </Button>
            </Stack>

            {qrImageUrl && (
              <Box
                sx={{
                  mt: 3,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)',
                  p: 2.5,
                  bgcolor: isDark ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.85)',
                  textAlign: 'center',
                }}
              >
                <Stack direction="row" alignItems="center" justifyContent="center" spacing={1} sx={{ mb: 1.5 }}>
                  <QrCode2Icon fontSize="small" color="primary" />
                  <Typography variant="subtitle2" fontWeight={800}>
                    Business Card QR Code
                  </Typography>
                </Stack>

                <Box
                  component="img"
                  src={qrImageUrl}
                  alt="Business card QR"
                  sx={{
                    width: 170,
                    height: 170,
                    borderRadius: 2,
                    bgcolor: '#fff',
                    p: 1.25,
                    border: '1px solid rgba(0,0,0,0.1)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    mx: 'auto',
                  }}
                />

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 2 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={async () => {
                      try {
                        const response = await fetch(qrImageUrl);
                        const blob = await response.blob();
                        const objectUrl = URL.createObjectURL(blob);
                        const link = document.createElement('a');
                        link.href = objectUrl;
                        link.download = `${(config.businessName || 'business-card')
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')}-qr.png`;
                        document.body.appendChild(link);
                        link.click();
                        link.remove();
                        URL.revokeObjectURL(objectUrl);
                        onSuccess('QR code downloaded successfully.');
                      } catch {
                        window.open(qrImageUrl, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    sx={{ borderRadius: '999px', fontWeight: 700 }}
                  >
                    Download QR
                  </Button>
                  <Button
                    fullWidth
                    startIcon={<OpenInNewIcon />}
                    onClick={() => window.open(qrImageUrl, '_blank', 'noopener,noreferrer')}
                    sx={{ borderRadius: '999px', fontWeight: 700 }}
                  >
                    Open Image
                  </Button>
                </Stack>
              </Box>
            )}
          </Paper>
        )}
      </Paper>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => {
          setAuthOpen(false);
          setTimeout(() => void runPublishFlow(), 300);
        }}
      />

      {projectIdForPayment && config && (
        <PaymentDialog
          open={paymentOpen}
          projectId={projectIdForPayment}
          businessName={config.businessName}
          liveSlug={slugState.slug}
          onClose={() => setPaymentOpen(false)}
          onPaid={async () => {
            try {
              await handlePublished(projectIdForPayment);
              setPaymentOpen(false);
              setDownloadError(null);
            } catch (e) {
              const err = getFriendlyError(e, 'server');
              setDownloadError(err);
              onError(err.message);
              throw e;
            }
          }}
          onManualSubmitted={async () => {
            setPaymentOpen(false);
            setDownloadError(null);
            onSuccess('Payment proof submitted. Admin will verify and publish your project soon.');
          }}
        />
      )}
    </>
  );
}

