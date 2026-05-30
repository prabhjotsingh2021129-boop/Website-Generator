import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import {
  generateZip,
  getDownloadUrl,
  getProjectById,
  getMyWebsites,
} from '@/services/api/billingApi';
import { buildAndDownloadZip } from '@/services/zipBuilder';

interface WebsiteItem {
  id: string;
  title: string;
  businessName: string;
  businessType: string;
  updatedAt: string;
  entitlement: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
}

export function MyWebsitesPage() {
  const [items, setItems] = useState<WebsiteItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const websites = await getMyWebsites();
      setItems(websites);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const isEmpty = useMemo(() => !loading && items.length === 0, [items.length, loading]);

  const handleDownload = async (projectId: string) => {
    await generateZip(projectId);
    await getDownloadUrl(projectId);
    const project = await getProjectById(projectId);
    await buildAndDownloadZip({
      config: project.configData,
      assets: [],
    });
  };

  return (
    <Container sx={{ py: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight={800}>
          My Websites
        </Typography>
        <Button component={RouterLink} to="/" variant="outlined">
          Create new project
        </Button>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
      {isEmpty && (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6">No paid projects yet</Typography>
          <Typography color="text.secondary" sx={{ mt: 1, mb: 2 }}>
            Build a website and complete payment to see it here.
          </Typography>
          <Button component={RouterLink} to="/" variant="contained">
            Start now
          </Button>
        </Paper>
      )}
      <Stack spacing={2}>
        {items.map((item) => (
          <Paper key={item.id} sx={{ p: 2, border: '1px solid', borderColor: 'divider' }}>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              justifyContent="space-between"
              alignItems={{ md: 'center' }}
              gap={2}
            >
              <Box>
                <Typography variant="h6">{item.businessName}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.businessType} • Updated {new Date(item.updatedAt).toLocaleString()}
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
                  to={`/build/${item.businessType}?projectId=${item.id}`}
                  variant="outlined"
                  size="small"
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  onClick={() => void handleDownload(item.id)}
                  disabled={item.entitlement.status !== 'active'}
                >
                  Download
                </Button>
                {item.entitlement.status !== 'active' && (
                  <Button
                    size="small"
                    variant="contained"
                    component={RouterLink}
                    to={`/build/${item.businessType}?projectId=${item.id}`}
                  >
                    Repurchase
                  </Button>
                )}
              </Stack>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Container>
  );
}

