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
    <Paper sx={{ overflow: 'hidden', borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: '0 10px 30px -10px rgb(0 0 0 / 0.1)' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 1.5, bgcolor: '#f8fafc', borderBottom: '1px solid', borderColor: 'divider', flexWrap: 'wrap', gap: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Box sx={{ display: 'flex', gap: 0.75, mr: 2 }}>
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ef4444' }} />
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#eab308' }} />
            <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#22c55e' }} />
          </Box>
          <Typography variant="subtitle2" fontWeight={600} color="text.secondary">
            Live Preview
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button size="small" startIcon={<RefreshIcon />} onClick={refreshPreview} sx={{ color: 'text.secondary' }}>
            Refresh
          </Button>
          <Button
            size="small"
            startIcon={<OpenInNewIcon />}
            onClick={() => {
              const previewStateKey = `preview-state-${Date.now()}`;
              try {
                sessionStorage.setItem(previewStateKey, JSON.stringify(config));
              } catch {
                // If storage fails, preview page gracefully falls back.
              }
              const qs = new URLSearchParams();
              if (config.projectType) qs.set('projectType', config.projectType);
              const selectedTemplateId =
                typeof config.templateMeta?.selectedTemplateId === 'string'
                  ? config.templateMeta.selectedTemplateId
                  : '';
              if (selectedTemplateId) qs.set('templateId', selectedTemplateId);
              qs.set('previewStateKey', previewStateKey);
              const suffix = qs.toString();
              const url = `/preview/${paramType ?? config.businessType}${suffix ? `?${suffix}` : ''}`;
              window.open(url, '_blank');
            }}
            sx={{ color: 'text.secondary' }}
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
