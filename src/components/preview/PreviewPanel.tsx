import { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import DesktopWindowsIcon from '@mui/icons-material/DesktopWindows';
import TabletMacIcon from '@mui/icons-material/TabletMac';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import LockIcon from '@mui/icons-material/Lock';
import { useSiteStore } from '@/state/useSiteStore';
import { TemplatePreview } from '@/templates/previewRegistry';
import { useParams } from 'react-router-dom';

type DeviceMode = 'desktop' | 'tablet' | 'mobile';

export function PreviewPanel() {
  const config = useSiteStore((s) => s.config);
  const previewKey = useSiteStore((s) => s.previewKey);
  const refreshPreview = useSiteStore((s) => s.refreshPreview);
  const { businessType: paramType } = useParams();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop');
  const [isRefreshing, setIsRefreshing] = useState(false);

  if (!config) {
    return (
      <Paper sx={{ p: 4, borderRadius: 4, textAlign: 'center' }}>
        <Typography color="text.secondary">Complete the form to see preview.</Typography>
      </Paper>
    );
  }

  const handleRefresh = () => {
    setIsRefreshing(true);
    refreshPreview();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const getViewportWidth = () => {
    switch (deviceMode) {
      case 'mobile':
        return 390;
      case 'tablet':
        return 768;
      case 'desktop':
      default:
        return '100%';
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        overflow: 'hidden',
        borderRadius: { xs: 4, sm: 6 },
        border: '1px solid',
        borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)',
        boxShadow: isDark
          ? '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255,255,255,0.05)'
          : '0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0,0,0,0.04)',
        bgcolor: isDark ? '#090d16' : '#0f172a',
        transition: 'all 0.3s ease-in-out',
      }}
    >
      {/* Browser Bar */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{
          p: { xs: 1.25, sm: 1.75 },
          px: { xs: 2, sm: 2.5 },
          bgcolor: isDark ? 'rgba(15, 23, 42, 0.95)' : '#1e293b',
          borderBottom: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.1)',
          gap: 1.5,
          flexWrap: 'nowrap',
        }}
      >
        {/* Window Controls Traffic Lights */}
        <Stack direction="row" spacing={0.85} alignItems="center">
          <Box sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: '#ff5f56', boxShadow: '0 0 6px rgba(255,95,86,0.4)' }} />
          <Box sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: '#ffbd2e', boxShadow: '0 0 6px rgba(255,189,46,0.4)' }} />
          <Box sx={{ width: 11, height: 11, borderRadius: '50%', bgcolor: '#27c93f', boxShadow: '0 0 6px rgba(39,201,63,0.4)' }} />
        </Stack>

        {/* Browser Simulated Address Bar */}
        <Box
          sx={{
            flex: 1,
            maxWidth: 380,
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1,
            px: 2,
            py: 0.5,
            bgcolor: 'rgba(0, 0, 0, 0.35)',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <LockIcon sx={{ fontSize: 13, color: '#10b981' }} />
          <Typography
            variant="caption"
            noWrap
            sx={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.74rem',
              fontWeight: 500,
              letterSpacing: '0.01em',
              fontFamily: 'monospace',
            }}
          >
            sitegen.pro/site/{paramType ?? config.businessType}
          </Typography>
        </Box>

        {/* Viewport Device Switcher & Quick Actions */}
        <Stack direction="row" spacing={0.5} alignItems="center">
          <Stack
            direction="row"
            spacing={0.25}
            sx={{
              bgcolor: 'rgba(0, 0, 0, 0.4)',
              p: 0.4,
              borderRadius: '999px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: { xs: 'none', sm: 'flex' },
            }}
          >
            <Tooltip title="Desktop View">
              <IconButton
                size="small"
                onClick={() => setDeviceMode('desktop')}
                sx={{
                  color: deviceMode === 'desktop' ? '#ffffff' : 'rgba(255,255,255,0.4)',
                  bgcolor: deviceMode === 'desktop' ? 'rgba(79,70,229,0.7)' : 'transparent',
                  p: 0.5,
                  borderRadius: '999px',
                  '&:hover': { color: '#ffffff' },
                }}
              >
                <DesktopWindowsIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Tablet View">
              <IconButton
                size="small"
                onClick={() => setDeviceMode('tablet')}
                sx={{
                  color: deviceMode === 'tablet' ? '#ffffff' : 'rgba(255,255,255,0.4)',
                  bgcolor: deviceMode === 'tablet' ? 'rgba(79,70,229,0.7)' : 'transparent',
                  p: 0.5,
                  borderRadius: '999px',
                  '&:hover': { color: '#ffffff' },
                }}
              >
                <TabletMacIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Mobile View">
              <IconButton
                size="small"
                onClick={() => setDeviceMode('mobile')}
                sx={{
                  color: deviceMode === 'mobile' ? '#ffffff' : 'rgba(255,255,255,0.4)',
                  bgcolor: deviceMode === 'mobile' ? 'rgba(79,70,229,0.7)' : 'transparent',
                  p: 0.5,
                  borderRadius: '999px',
                  '&:hover': { color: '#ffffff' },
                }}
              >
                <PhoneIphoneIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          </Stack>

          <Tooltip title="Refresh Live Preview">
            <IconButton
              size="small"
              onClick={handleRefresh}
              sx={{
                color: 'rgba(255,255,255,0.85)',
                bgcolor: 'rgba(255,255,255,0.06)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.15)', color: '#ffffff' },
                transition: 'all 0.2s ease',
              }}
            >
              <RefreshIcon
                sx={{
                  fontSize: 18,
                  transition: 'transform 0.5s ease',
                  transform: isRefreshing ? 'rotate(360deg)' : 'rotate(0deg)',
                }}
              />
            </IconButton>
          </Tooltip>

          <Button
            size="small"
            startIcon={<OpenInNewIcon sx={{ fontSize: '15px !important' }} />}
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
            sx={{
              color: '#ffffff',
              bgcolor: 'rgba(79,70,229,0.8)',
              fontSize: '0.78rem',
              fontWeight: 700,
              borderRadius: '999px',
              px: 1.75,
              py: 0.4,
              boxShadow: '0 2px 8px rgba(79,70,229,0.4)',
              '&:hover': { bgcolor: '#4f46e5' },
            }}
          >
            New Tab
          </Button>
        </Stack>
      </Stack>

      {/* Main Preview Container Viewport */}
      <Box
        sx={{
          height: { xs: '72vh', md: 'calc(100vh - 160px)' },
          overflow: 'auto',
          bgcolor: isDark ? '#020617' : '#0f172a',
          p: deviceMode === 'desktop' ? 0 : { xs: 1, sm: 3 },
          display: 'flex',
          justifyContent: 'center',
          alignItems: deviceMode === 'desktop' ? 'stretch' : 'flex-start',
          transition: 'all 0.3s ease',
        }}
      >
        <Box
          key={previewKey}
          sx={{
            width: getViewportWidth(),
            maxWidth: '100%',
            bgcolor: '#ffffff',
            borderRadius: deviceMode === 'desktop' ? 0 : 4,
            overflow: 'hidden',
            boxShadow:
              deviceMode === 'desktop'
                ? 'none'
                : '0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)',
            transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            my: deviceMode === 'desktop' ? 0 : 'auto',
            minHeight: deviceMode === 'desktop' ? '100%' : 'auto',
          }}
        >
          <TemplatePreview config={config} />
        </Box>
      </Box>
    </Paper>
  );
}

