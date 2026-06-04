import { useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  List,
  ListItem,
  Paper,
  Typography,
  useTheme,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useSiteStore } from '@/state/useSiteStore';
import { buildAndDownloadZip, getZipFileTree } from '@/services/zipBuilder';
import { siteFormSchema } from '@/schemas/siteFormSchema';
import { useAuth } from '@/features/auth/AuthContext';
import { AuthModal } from '@/features/auth/AuthModal';
import { PaymentDialog } from '@/features/payment/PaymentDialog';
import { InlineErrorBox } from '@/components/common/ActionableErrorAlert';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';
import {
  createProjectFromConfig,
  generateZip,
  getDownloadUrl,
  getEntitlement,
  updateProjectFromConfig,
} from '@/services/api/billingApi';

const INSTALL_INSTRUCTIONS = `npm install
npm run dev

# Production build:
npm run build`;

export function DownloadPanel({
  onSuccess,
  onError,
}: {
  onSuccess: () => void;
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

  if (!config) return null;

  const performClientDownload = async (projectId: string) => {
    await getDownloadUrl(projectId);
    await buildAndDownloadZip({ config, assets });
  };

  let fileTree: string[] = [];
  try {
    fileTree = getZipFileTree(config.businessType);
  } catch (e) {
    const err = getFriendlyError(e, 'download');
    return <InlineErrorBox error={err} onRetry={() => window.location.reload()} />;
  }

  const runDownloadFlow = async () => {
    const parsed = siteFormSchema.safeParse(config);
    if (!parsed.success) {
      const err: FriendlyError = {
        category: 'download',
        title: 'Form incomplete',
        message: 'Fix required fields in the form (business name, phone, address, etc.) before downloading.',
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
      } else {
        await updateProjectFromConfig(projectId, config);
      }

      const entitlement = await getEntitlement(projectId);
      if (!entitlement || entitlement.status !== 'active') {
        setProjectIdForPayment(projectId);
        setPaymentOpen(true);
        return;
      }

      try {
        await generateZip(projectId);
      } catch (e) {
        const err = getFriendlyError(e, 'generation');
        setDownloadError(err);
        onError(err.message);
        return;
      }
      await performClientDownload(projectId);
      onSuccess();
    } catch (e) {
      const err = getFriendlyError(e, 'download');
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
          Login and complete a one-time payment to unlock 90 days of unlimited ZIP downloads for this project.
        </Typography>
        {downloadError && (
          <Box sx={{ mb: 3 }}>
            <InlineErrorBox
              error={downloadError}
              onRetry={() => void runDownloadFlow()}
            />
          </Box>
        )}
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <DownloadIcon />}
          onClick={() => void runDownloadFlow()}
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
          Download Source Code
        </Button>
        <Button
          sx={{ mt: 2, py: 1, borderRadius: 8, fontWeight: 600 }}
          fullWidth
          startIcon={<ContentCopyIcon />}
          onClick={() => navigator.clipboard.writeText(INSTALL_INSTRUCTIONS)}
        >
          Copy install instructions
        </Button>
        <Box sx={{ mt: 4 }}>
          <Typography variant="subtitle2" fontWeight={700} color="text.primary" gutterBottom>
            ZIP includes:
          </Typography>
          <List dense sx={{ 
            maxHeight: 180, 
            overflow: 'auto', 
            bgcolor: isDark ? 'rgba(0,0,0,0.2)' : '#f8fafc', 
            borderRadius: 3,
            border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
            p: 2
          }}>
            {fileTree.slice(0, 30).map((f) => (
              <ListItem key={f} sx={{ py: 0.5, px: 0 }}>
                <Typography variant="body2" fontFamily="monospace" sx={{ color: isDark ? 'text.secondary' : '#475569', fontSize: '0.85rem' }}>
                  {f}
                </Typography>
              </ListItem>
            ))}
          </List>
        </Box>
      </Paper>
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => {
          setAuthOpen(false);
          setTimeout(() => void runDownloadFlow(), 300);
        }}
      />
      {projectIdForPayment && config && (
        <PaymentDialog
          open={paymentOpen}
          projectId={projectIdForPayment}
          businessName={config.businessName}
          onClose={() => setPaymentOpen(false)}
          onPaid={async () => {
            try {
              await generateZip(projectIdForPayment);
            } catch (e) {
              const err = getFriendlyError(e, 'generation');
              setDownloadError(err);
              onError(err.message);
              throw e;
            }
            try {
              await performClientDownload(projectIdForPayment);
              setDownloadError(null);
              onSuccess();
            } catch (e) {
              const err = getFriendlyError(e, 'download');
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
