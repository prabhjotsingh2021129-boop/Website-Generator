import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  List,
  ListItem,
  Paper,
  Stack,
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

  if (!config) return null;

  const performClientDownload = async (projectId: string) => {
    // Server call enforces entitlement and writes download logs.
    await getDownloadUrl(projectId);
    await buildAndDownloadZip({ config, assets });
  };

  let fileTree: string[] = [];
  try {
    fileTree = getZipFileTree(config.businessType);
  } catch (e) {
    return (
      <Alert severity="error">
        {(e as Error).message}
      </Alert>
    );
  }

  const handleDownload = async () => {
    const parsed = siteFormSchema.safeParse(config);
    if (!parsed.success) {
      onError('Please fix form errors before downloading.');
      return;
    }

    if (!user) {
      setAuthOpen(true);
      return;
    }

    setLoading(true);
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

      await generateZip(projectId);
      await performClientDownload(projectId);
      onSuccess();
    } catch (e) {
      onError((e as Error).message || 'ZIP build failed');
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
          Download requires login + one-time payment. Access remains active for 90 days with
          unlimited re-download.
        </Typography>
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <DownloadIcon />}
          onClick={() => void handleDownload()}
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
            {fileTree.length > 30 && (
              <ListItem>
                <Typography variant="caption">…and {fileTree.length - 30} more files</Typography>
              </ListItem>
            )}
          </List>
        </Box>
        <Stack
          component="pre"
          sx={{
            mt: 2,
            p: 1,
            bgcolor: 'grey.900',
            color: 'grey.100',
            borderRadius: 1,
            fontSize: 12,
          }}
        >
          {INSTALL_INSTRUCTIONS}
        </Stack>
      </Paper>
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => {
          setAuthOpen(false);
          setTimeout(() => {
            void handleDownload();
          }, 300);
        }}
      />
      {projectIdForPayment && config && (
        <PaymentDialog
          open={paymentOpen}
          projectId={projectIdForPayment}
          businessName={config.businessName}
          onClose={() => setPaymentOpen(false)}
          onPaid={async () => {
            await generateZip(projectIdForPayment);
            await performClientDownload(projectIdForPayment);
            onSuccess();
          }}
        />
      )}
    </>
  );
}
