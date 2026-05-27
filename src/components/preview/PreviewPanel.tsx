import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { useSiteStore } from '@/state/useSiteStore';
import { TemplatePreview } from '@/templates/previewRegistry';
import { useParams } from 'react-router-dom';

export function PreviewPanel() {
  const config = useSiteStore((s) => s.config);
  const previewKey = useSiteStore((s) => s.previewKey);
  const refreshPreview = useSiteStore((s) => s.refreshPreview);
  const { businessType: paramType } = useParams();
  if (!config) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography>Complete the form to see preview.</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ overflow: 'hidden', border: 1, borderColor: 'divider' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 1.5, bgcolor: 'grey.100' }}>
        <Typography variant="subtitle2" fontWeight={600}>
          Live preview
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button size="small" startIcon={<RefreshIcon />} onClick={refreshPreview}>
            Refresh
          </Button>
          <Button
            size="small"
            startIcon={<OpenInNewIcon />}
            onClick={() => window.open(`/preview/${paramType ?? config.businessType}`, '_blank')}
          >
            New tab
          </Button>
        </Stack>
      </Stack>
      <Box
        key={previewKey}
        sx={{
          height: { xs: '70vh', md: 'calc(100vh - 120px)' },
          overflow: 'auto',
          bgcolor: '#fff',
        }}
      >
        <TemplatePreview config={config} />
      </Box>
    </Paper>
  );
}
