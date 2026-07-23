import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import {
  deleteProject,
  generateZip,
  getDownloadUrl,
  getMyProjects,
  getProjectById,
  publishProject,
  renewProject,
} from '@/services/api/billingApi';
import { buildAndDownloadZip } from '@/services/zipBuilder';
import { ActionableErrorAlert } from '@/components/common/ActionableErrorAlert';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';

interface WebsiteItem {
  id: string;
  title: string;
  projectName: string;
  projectType: 'business-card' | 'mini-site' | 'website';
  template: string;
  slug?: string;
  businessName: string;
  businessType: string;
  updatedAt: string;
  entitlement: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
}

export function MyWebsitesPage() {
  const [items, setItems] = useState<WebsiteItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [pageError, setPageError] = useState<FriendlyError | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [itemErrors, setItemErrors] = useState<Record<string, FriendlyError>>({});

  const load = async () => {
    setLoading(true);
    setPageError(null);
    try {
      const websites = await getMyProjects();
      setItems(websites);
    } catch (e) {
      setPageError(getFriendlyError(e, 'server'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const isEmpty = useMemo(() => !loading && items.length === 0, [items.length, loading]);

  const handleDownload = async (item: WebsiteItem) => {
    setDownloadingId(item.id);
    setItemErrors((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
    try {
      try {
        await generateZip(item.id);
      } catch (e) {
        setItemErrors((prev) => ({
          ...prev,
          [item.id]: getFriendlyError(e, 'generation'),
        }));
        return;
      }
      await getDownloadUrl(item.id);
      const project = await getProjectById(item.id);
      await buildAndDownloadZip({
        config: project.data ?? project.configData,
        assets: [],
      });
    } catch (e) {
      setItemErrors((prev) => ({
        ...prev,
        [item.id]: getFriendlyError(e, 'download'),
      }));
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight={800}>
          My Projects
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button variant="text" onClick={() => void load()} disabled={loading}>
            Refresh
          </Button>
          <Button component={RouterLink} to="/create-project" variant="outlined">
            Create Project
          </Button>
        </Stack>
      </Stack>

      {pageError && (
        <Box sx={{ mb: 2 }}>
          <ActionableErrorAlert error={pageError} onRetry={load} onDismiss={() => setPageError(null)} />
        </Box>
      )}

      {loading && items.length === 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {isEmpty && !pageError && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6">No paid projects yet</Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
            Build a project and complete payment to see it here.
          </Typography>
          <Button component={RouterLink} to="/create-project" variant="contained">
            Start now
          </Button>
        </Paper>
      )}

      <Stack spacing={2}>
        {items.map((item) => (
          <Paper key={item.id} sx={{ p: 2, border: '1px solid', borderColor: 'divider' }}>
            {itemErrors[item.id] && (
              <Box sx={{ mb: 2 }}>
                <ActionableErrorAlert
                  error={itemErrors[item.id]}
                  onRetry={() => void handleDownload(item)}
                  onDismiss={() =>
                    setItemErrors((prev) => {
                      const next = { ...prev };
                      delete next[item.id];
                      return next;
                    })
                  }
                />
              </Box>
            )}
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              justifyContent="space-between"
              alignItems={{ md: 'center' }}
              gap={2}
            >
              <Box>
                <Typography variant="h6">{item.projectName || item.businessName}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.projectType} • {item.template || item.businessType} • Updated{' '}
                  {new Date(item.updatedAt).toLocaleString()}
                </Typography>
              </Box>
              <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center">
                <Chip
                  color={item.entitlement.status === 'active' ? 'success' : 'warning'}
                  label={
                    item.entitlement.status === 'active'
                      ? `Active (${item.entitlement.daysLeft} days left)`
                      : 'Expired'
                  }
                />
                <Button
                  component={RouterLink}
                  to={`/build/${item.template || item.businessType}?projectId=${item.id}`}
                  variant="outlined"
                  size="small"
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => void publishProject(item.id)}
                >
                  Publish
                </Button>
                <Button
                  size="small"
                  variant="contained"
                  disabled={item.entitlement.status !== 'active' || downloadingId === item.id}
                  onClick={() => void handleDownload(item)}
                  startIcon={
                    downloadingId === item.id ? (
                      <CircularProgress size={14} color="inherit" />
                    ) : undefined
                  }
                >
                  {downloadingId === item.id ? 'Preparing…' : 'Download'}
                </Button>
                {item.entitlement.status !== 'active' && (
                  <Button
                    size="small"
                    variant="outlined"
                    component={RouterLink}
                    to={`/build/${item.template || item.businessType}?projectId=${item.id}`}
                  >
                    Renew
                  </Button>
                )}
                <Button size="small" color="warning" onClick={() => void renewProject(item.id)}>
                  Renew
                </Button>
                <Button
                  size="small"
                  color="error"
                  onClick={async () => {
                    await deleteProject(item.id);
                    await load();
                  }}
                >
                  Delete
                </Button>
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Container>
  );
}
