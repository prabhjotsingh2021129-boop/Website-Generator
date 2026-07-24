import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
  useTheme,
} from '@mui/material';
import { Link as RouterLink, useParams } from 'react-router-dom';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { TemplatePreview } from '@/templates/previewRegistry';
import { getPublicProjectBySlug } from '@/services/api/billingApi';
import type { SiteConfig } from '@/types/siteConfig';
import { getApiErrorMessage } from '@/services/api/client';
import { SiteGenLogo } from '@/components/brand/SiteGenLogo';

export function PublicProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  useEffect(() => {
    if (!slug) {
      setError('Missing project slug.');
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    getPublicProjectBySlug(slug)
      .then((data) => {
        if (!cancelled) setConfig(data.configData);
      })
      .catch((err) => {
        if (!cancelled) setError(getApiErrorMessage(err));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#070a13',
          color: '#ffffff',
        }}
      >
        <CircularProgress size={48} sx={{ color: '#4f46e5', mb: 2 }} />
        <Typography variant="body2" color="rgba(255,255,255,0.7)" fontWeight={600}>
          Loading project preview...
        </Typography>
      </Box>
    );
  }

  if (!config || error) {
    const normalizedError = (error ?? 'Project is unavailable.').toLowerCase();
    const isExpiredError =
      normalizedError.includes('expired') || normalizedError.includes('entitlement');

    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: isDark ? '#020617' : '#0f172a',
          color: '#f8fafc',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Background Ambient Glow Effects */}
        <Box
          sx={{
            position: 'absolute',
            top: '-20%',
            left: '20%',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.12) 0%, transparent 60%)',
            filter: 'blur(80px)',
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '-20%',
            right: '15%',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(79, 70, 229, 0.15) 0%, transparent 60%)',
            filter: 'blur(80px)',
            pointerEvents: 'none',
          }}
        />

        {/* Top Minimal Branding Header */}
        <Container maxWidth="lg" sx={{ py: 3, position: 'relative', zIndex: 10 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <SiteGenLogo size={36} showWordmark asLink />
            <Button
              component={RouterLink}
              to="/dashboard/my-projects"
              variant="outlined"
              size="small"
              sx={{
                borderRadius: 999,
                px: 2.5,
                borderColor: 'rgba(255,255,255,0.2)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.85rem',
                textTransform: 'none',
                '&:hover': { borderColor: '#ffffff', bgcolor: 'rgba(255,255,255,0.05)' },
              }}
            >
              Sign In to Dashboard
            </Button>
          </Stack>
        </Container>

        {/* Main Content Area */}
        <Container
          maxWidth="sm"
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: 6,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              width: '100%',
              p: { xs: 4, sm: 5 },
              borderRadius: 6,
              bgcolor: 'rgba(15, 23, 42, 0.75)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.6)',
              textAlign: 'center',
            }}
          >
            {/* Pulsing Icon Header */}
            <Box
              sx={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                bgcolor: isExpiredError ? 'rgba(245, 158, 11, 0.12)' : 'rgba(239, 68, 68, 0.12)',
                border: '1px solid',
                borderColor: isExpiredError ? 'rgba(245, 158, 11, 0.3)' : 'rgba(239, 68, 68, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
                boxShadow: isExpiredError
                  ? '0 0 30px rgba(245, 158, 11, 0.25)'
                  : '0 0 30px rgba(239, 68, 68, 0.25)',
              }}
            >
              <HourglassEmptyIcon
                sx={{
                  fontSize: 36,
                  color: isExpiredError ? '#f59e0b' : '#ef4444',
                }}
              />
            </Box>

            {/* Status Pill */}
            <Chip
              label={isExpiredError ? 'PROJECT PLAN EXPIRED' : 'UNAVAILABLE'}
              size="small"
              sx={{
                mb: 2,
                px: 1.5,
                fontWeight: 800,
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                bgcolor: isExpiredError ? 'rgba(245, 158, 11, 0.18)' : 'rgba(239, 68, 68, 0.18)',
                color: isExpiredError ? '#fbbf24' : '#f87171',
                border: '1px solid',
                borderColor: isExpiredError ? 'rgba(245, 158, 11, 0.35)' : 'rgba(239, 68, 68, 0.35)',
              }}
            />

            {/* Headline */}
            <Typography
              variant="h4"
              fontWeight={900}
              gutterBottom
              sx={{
                fontSize: { xs: '1.75rem', sm: '2.1rem' },
                letterSpacing: '-0.02em',
                color: '#ffffff',
                mb: 1.5,
              }}
            >
              {isExpiredError ? 'Project Access Expired' : 'Project Unavailable'}
            </Typography>

            {/* Project Slug Tag */}
            {slug && (
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2,
                  py: 0.5,
                  borderRadius: 3,
                  bgcolor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  mb: 3,
                }}
              >
                <FolderIcon sx={{ fontSize: 16, color: '#a5b4fc' }} />
                <Typography variant="caption" fontFamily="monospace" color="#cbd5e1">
                  site/{slug}
                </Typography>
              </Box>
            )}

            {/* Description */}
            <Typography
              variant="body1"
              color="rgba(255, 255, 255, 0.7)"
              paragraph
              sx={{ lineHeight: 1.65, mb: 4, fontSize: '0.95rem' }}
            >
              {isExpiredError
                ? 'The 90-day active entitlement for this website project has ended. The project owner can renew the plan anytime from their dashboard to restore live access.'
                : 'This project link may be invalid, unpublished, or temporarily undergoing maintenance.'}
            </Typography>

            {/* Owner Callout Helper Box */}
            {isExpiredError && (
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 4,
                  bgcolor: 'rgba(79, 70, 229, 0.08)',
                  border: '1px dashed rgba(99, 102, 241, 0.3)',
                  textAlign: 'left',
                  mb: 4,
                }}
              >
                <Typography variant="subtitle2" fontWeight={800} color="#a5b4fc" gutterBottom>
                  Are you the owner of this website?
                </Typography>
                <Typography variant="body2" color="rgba(255, 255, 255, 0.65)" sx={{ fontSize: '0.85rem' }}>
                  Log in to your account, open <strong>My Projects</strong>, and click <strong>Renew Plan</strong> to immediately reactivate this website and unlock source code downloads.
                </Typography>
              </Box>
            )}

            {/* Action Buttons Stack */}
            <Stack spacing={2}>
              <Button
                component={RouterLink}
                to="/dashboard/my-projects"
                variant="contained"
                size="large"
                fullWidth
                startIcon={<AutorenewIcon />}
                sx={{
                  py: 1.5,
                  borderRadius: 8,
                  fontWeight: 800,
                  fontSize: '1rem',
                  textTransform: 'none',
                  background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                  boxShadow: '0 8px 25px -5px rgba(236, 72, 153, 0.4)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #4338ca, #db2777)',
                    boxShadow: '0 12px 30px -5px rgba(236, 72, 153, 0.6)',
                  },
                }}
              >
                Go to My Projects & Renew
              </Button>

              <Button
                component={RouterLink}
                to="/create-project"
                variant="outlined"
                size="large"
                fullWidth
                startIcon={<AutoAwesomeIcon />}
                sx={{
                  py: 1.4,
                  borderRadius: 8,
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  textTransform: 'none',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  '&:hover': {
                    borderColor: '#ffffff',
                    bgcolor: 'rgba(255, 255, 255, 0.05)',
                  },
                }}
              >
                Create New Project
              </Button>

              <Button
                component={RouterLink}
                to="/"
                variant="text"
                size="small"
                startIcon={<HomeIcon />}
                sx={{
                  color: 'rgba(255, 255, 255, 0.6)',
                  fontWeight: 600,
                  textTransform: 'none',
                  '&:hover': { color: '#ffffff' },
                }}
              >
                Return to Homepage
              </Button>
            </Stack>

            {/* Help / Support Footer Link */}
            <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <Stack direction="row" spacing={1} justifyContent="center" alignItems="center">
                <SupportAgentIcon sx={{ fontSize: 16, color: 'rgba(255,255,255,0.4)' }} />
                <Typography variant="caption" color="rgba(255,255,255,0.5)">
                  Need help? Contact support at{' '}
                  <Box
                    component="a"
                    href="mailto:support@sitegenpro.com"
                    sx={{ color: '#a5b4fc', textDecoration: 'none', fontWeight: 700 }}
                  >
                    support@sitegenpro.com
                  </Box>
                </Typography>
              </Stack>
            </Box>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ height: '100vh', overflow: 'auto' }}>
      <TemplatePreview config={config} />
    </Box>
  );
}
