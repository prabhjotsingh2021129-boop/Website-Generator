import { useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  List,
  ListItem,
  Paper,
  Typography,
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
      <Paper sx={{ p: 2, border: 1, borderColor: 'divider' }}>
        <Typography variant="h6" gutterBottom>
          Download
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          Login and one-time payment unlock 90 days of unlimited ZIP downloads for this project.
        </Typography>
        {downloadError && (
          <InlineErrorBox
            error={downloadError}
            onRetry={() => void runDownloadFlow()}
          />
        )}
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <DownloadIcon />}
          onClick={() => void runDownloadFlow()}
          disabled={loading}
        >
          Download source code (ZIP)
        </Button>
        <Button
          sx={{ mt: 1 }}
          fullWidth
          startIcon={<ContentCopyIcon />}
          onClick={() => navigator.clipboard.writeText(INSTALL_INSTRUCTIONS)}
        >
          Copy install instructions
        </Button>
        <Box sx={{ mt: 2 }}>
          <Typography variant="caption" color="text.secondary">
            ZIP includes:
          </Typography>
          <List dense sx={{ maxHeight: 160, overflow: 'auto', bgcolor: 'grey.50', borderRadius: 1 }}>
            {fileTree.slice(0, 30).map((f) => (
              <ListItem key={f} sx={{ py: 0 }}>
                <Typography variant="caption" fontFamily="monospace">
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
