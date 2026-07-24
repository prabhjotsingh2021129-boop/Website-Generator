import { useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Stack,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DownloadIcon from '@mui/icons-material/Download';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { useSiteStore } from '@/state/useSiteStore';
import { siteFormSchema } from '@/schemas/siteFormSchema';
import { useAuth } from '@/features/auth/AuthContext';
import { AuthModal } from '@/features/auth/AuthModal';
import { PaymentDialog } from '@/features/payment/PaymentDialog';
import { InlineErrorBox } from '@/components/common/ActionableErrorAlert';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';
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

  if (!config) return null;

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

    if (!user) {
      setAuthOpen(true);
      return;
    }

    setLoading(true);
    setDownloadError(null);
    setLiveUrl(null);
    try {
      let projectId = serverProjectId;
      if (!projectId) {
        const project = await createProjectFromConfig(config);
        projectId = project._id;
        setServerProjectId(projectId);
      } else {
        await updateProjectFromConfig(projectId, config);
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
    if (!user) {
      setAuthOpen(true);
      return;
    }
    setLoading(true);
    setDownloadError(null);
    try {
      let projectId = serverProjectId;
      if (!projectId) {
        const project = await createProjectFromConfig(config);
        projectId = project._id;
        setServerProjectId(projectId);
      }
      await saveProjectDraftFromConfig(projectId, config);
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
      <Paper sx={{ 
        p: { xs: 3, md: 4 }, 
        borderRadius: 6, 
        border: '1px solid', 
        borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)',
        boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
        bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff'
      }}>
        <Typography variant="h5" fontWeight={800} gutterBottom sx={{ letterSpacing: '-0.02em', color: 'text.primary' }}>
          Ready to Deploy?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.6 }}>
          Login and complete one-time payment to publish this project and get a live shareable link.
        </Typography>
        {downloadError && (
          <Box sx={{ mb: 3 }}>
            <InlineErrorBox
              error={downloadError}
              onRetry={() => void runPublishFlow()}
            />
          </Box>
        )}
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <LaunchIcon />}
          onClick={() => void runPublishFlow()}
          disabled={loading}
          sx={{ 
            py: 1.5,
            borderRadius: 8, 
            fontWeight: 700, 
            fontSize: '1.1rem',
            background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
            boxShadow: '0 4px 14px 0 rgba(139, 92, 246, 0.39)',
            '&:hover': { background: 'linear-gradient(45deg, #2563eb, #7c3aed)' }
          }}
        >
          Publish & Get Live Link
        </Button>
        <Button
          variant="outlined"
          size="large"
          fullWidth
          onClick={() => void saveAsDraft()}
          disabled={loading}
          sx={{ mt: 1.5, py: 1.3, borderRadius: 8, fontWeight: 700 }}
        >
          Save as Draft
        </Button>
        {liveUrl && (
          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 3,
              border: '1px solid',
              borderColor: isDark ? 'rgba(74, 222, 128, 0.35)' : 'rgba(22, 163, 74, 0.35)',
              bgcolor: isDark ? 'rgba(22, 163, 74, 0.12)' : 'rgba(22, 163, 74, 0.08)',
            }}
          >
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
              Live link ready
            </Typography>
            <TextField value={liveUrl} fullWidth size="small" InputProps={{ readOnly: true }} />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mt: 1.5 }}>
              <Button
                fullWidth
                startIcon={<ContentCopyIcon />}
                onClick={() => {
                  void navigator.clipboard.writeText(liveUrl);
                  onSuccess('Live link copied to clipboard.');
                }}
              >
                Copy Link
              </Button>
              <Button
                fullWidth
                variant="contained"
                color="success"
                startIcon={<LaunchIcon />}
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open Live Site
              </Button>
            </Stack>
            {qrImageUrl && (
              <Box
                sx={{
                  mt: 2,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)',
                  p: 2,
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.7)',
                }}
              >
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                  <QrCode2Icon fontSize="small" />
                  <Typography variant="subtitle2" fontWeight={700}>
                    QR for Business Card
                  </Typography>
                </Stack>
                <Box
                  component="img"
                  src={qrImageUrl}
                  alt="Business card QR"
                  sx={{
                    width: 180,
                    height: 180,
                    borderRadius: 1,
                    bgcolor: '#fff',
                    p: 1,
                    border: '1px solid rgba(0,0,0,0.12)',
                  }}
                />
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mt: 1.5 }}>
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
                        onSuccess('QR downloaded successfully.');
                      } catch {
                        window.open(qrImageUrl, '_blank', 'noopener,noreferrer');
                      }
                    }}
                  >
                    Download QR
                  </Button>
                  <Button
                    fullWidth
                    startIcon={<LaunchIcon />}
                    onClick={() => window.open(qrImageUrl, '_blank', 'noopener,noreferrer')}
                  >
                    Open QR
                  </Button>
                </Stack>
              </Box>
            )}
          </Box>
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
          projectType={config.projectType ?? 'website'}
          businessName={config.businessName}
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
        />
      )}
    </>
  );
}
