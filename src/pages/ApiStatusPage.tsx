import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  Button,
  Chip,
  LinearProgress,
  useTheme,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RefreshIcon from '@mui/icons-material/Refresh';
import SignalCellularAltIcon from '@mui/icons-material/SignalCellularAlt';
import SpeedIcon from '@mui/icons-material/Speed';

export function ApiStatusPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [refreshing, setRefreshing] = useState(false);

  const services = [
    { name: 'Core Backend REST API Engine', status: 'Operational', uptime: '100%', latency: '38ms' },
    { name: 'Firebase Auth & OTP Service', status: 'Operational', uptime: '99.99%', latency: '52ms' },
    { name: 'Telegram Webhook Gateway', status: 'Operational', uptime: '99.95%', latency: '65ms' },
    { name: 'WhatsApp Meta Cloud Gateway', status: 'Operational', uptime: '99.98%', latency: '82ms' },
    { name: 'Razorpay Payment Listener', status: 'Operational', uptime: '100%', latency: '44ms' },
    { name: 'ZIP Compiler & Entitlement Engine', status: 'Operational', uptime: '99.99%', latency: '120ms' },
  ];

  const pastDays = Array.from({ length: 90 }, (_, i) => ({
    day: i,
    ok: i !== 42 && i !== 75,
  }));

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Banner */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, md: 6 },
            borderRadius: 6,
            bgcolor: isDark ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.06)',
            border: '1px solid',
            borderColor: isDark ? 'rgba(16, 185, 129, 0.3)' : 'rgba(16, 185, 129, 0.2)',
            mb: 6,
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={3}
          >
            <Stack direction="row" spacing={2.5} alignItems="center">
              <CheckCircleIcon sx={{ fontSize: 44, color: '#10b981' }} />
              <Box>
                <Typography variant="h4" fontWeight={900} sx={{ letterSpacing: '-0.02em' }}>
                  All Systems Operational
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  All SiteGen Pro APIs, bot webhooks, and payment gateways are functioning normally.
                </Typography>
              </Box>
            </Stack>
            <Button
              variant="outlined"
              size="medium"
              startIcon={<RefreshIcon className={refreshing ? 'spin' : ''} />}
              onClick={handleRefresh}
              disabled={refreshing}
              sx={{ borderRadius: 4, fontWeight: 700 }}
            >
              Refresh Status
            </Button>
          </Stack>
        </Paper>

        {/* System Overview Metrics */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={12} sm={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 5,
                bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <SignalCellularAltIcon sx={{ color: '#10b981' }} />
                <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
                  Global Uptime (90 days)
                </Typography>
              </Stack>
              <Typography variant="h4" fontWeight={900}>
                99.98%
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 5,
                bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <SpeedIcon sx={{ color: '#4f46e5' }} />
                <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
                  Average API Latency
                </Typography>
              </Stack>
              <Typography variant="h4" fontWeight={900}>
                48 ms
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 5,
                bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                <CheckCircleIcon sx={{ color: '#ec4899' }} />
                <Typography variant="subtitle2" color="text.secondary" fontWeight={700}>
                  Active Entitlements Handled
                </Typography>
              </Stack>
              <Typography variant="h4" fontWeight={900}>
                100% Validated
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* Individual Services */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 6,
            bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            mb: 6,
          }}
        >
          <Typography variant="h5" fontWeight={800} gutterBottom sx={{ mb: 4 }}>
            System Components Status
          </Typography>
          <Stack spacing={3}>
            {services.map((svc) => (
              <Box key={svc.name}>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={1}
                  sx={{ mb: 1 }}
                >
                  <Typography variant="subtitle1" fontWeight={700}>
                    {svc.name}
                  </Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Typography variant="body2" color="text.secondary">
                      Latency: {svc.latency}
                    </Typography>
                    <Chip
                      label={svc.status}
                      size="small"
                      sx={{ bgcolor: 'rgba(16,185,129,0.15)', color: '#10b981', fontWeight: 800 }}
                    />
                  </Stack>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={100}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    bgcolor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
                    '& .MuiLinearProgress-bar': { bgcolor: '#10b981' },
                  }}
                />
              </Box>
            ))}
          </Stack>
        </Paper>

        {/* Past 90 Days Uptime Visualizer */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 6,
            bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
          }}
        >
          <Typography variant="h6" fontWeight={800} gutterBottom sx={{ mb: 3 }}>
            Past 90 Days Uptime History
          </Typography>
          <Stack direction="row" spacing={0.4} flexWrap="wrap" gap={0.5}>
            {pastDays.map((d) => (
              <Box
                key={d.day}
                sx={{
                  flex: 1,
                  minWidth: 8,
                  height: 36,
                  borderRadius: 1,
                  bgcolor: d.ok ? '#10b981' : '#f59e0b',
                  opacity: 0.85,
                  '&:hover': { opacity: 1, transform: 'scaleY(1.1)' },
                  transition: 'all 0.15s ease',
                }}
              />
            ))}
          </Stack>
          <Stack direction="row" justifyContent="space-between" sx={{ mt: 2 }}>
            <Typography variant="caption" color="text.secondary">
              90 days ago
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Today (100% Operational)
            </Typography>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
