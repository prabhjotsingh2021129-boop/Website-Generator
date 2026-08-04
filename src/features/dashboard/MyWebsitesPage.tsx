import { useEffect, useMemo, useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Grid,
  InputAdornment,
  LinearProgress,
  Paper,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditIcon from '@mui/icons-material/Edit';
import FolderIcon from '@mui/icons-material/Folder';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import LanguageIcon from '@mui/icons-material/Language';
import LaunchIcon from '@mui/icons-material/Launch';
import LayersIcon from '@mui/icons-material/Layers';
import PublishIcon from '@mui/icons-material/Publish';
import RefreshIcon from '@mui/icons-material/Refresh';
import SearchIcon from '@mui/icons-material/Search';

import {
  deleteProject,
  getMyProjects,
  publishProject,
} from '@/services/api/billingApi';
import { ActionableErrorAlert } from '@/components/common/ActionableErrorAlert';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';
import { PaymentDialog } from '@/features/payment/PaymentDialog';

interface WebsiteItem {
  id: string;
  title: string;
  projectName: string;
  projectType: 'business-card' | 'mini-site' | 'website';
  status: 'draft' | 'ready';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  template: string;
  slug?: string;
  businessName: string;
  businessType: string;
  updatedAt: string;
  published: boolean;
  liveUrl: string | null;
  manualPaymentReview: {
    status: 'pending' | 'approved' | 'rejected';
    createdAt: string;
    reviewedAt?: string | null;
    rejectionReason?: string | null;
  } | null;
  entitlement: { status: 'active' | 'expired' | 'revoked'; validUntil: string | null; daysLeft: number };
}

export function MyWebsitesPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [items, setItems] = useState<WebsiteItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [pageError, setPageError] = useState<FriendlyError | null>(null);
  const [publishingId, setPublishingId] = useState<string | null>(null);
  const [renewingItem, setRenewingItem] = useState<WebsiteItem | null>(null);
  const [itemErrors, setItemErrors] = useState<Record<string, FriendlyError>>({});

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'expired' | 'drafted'>('all');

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

  // Summary Metrics
  const stats = useMemo(() => {
    const total = items.length;
    const active = items.filter((i) => i.entitlement.status === 'active' && i.published).length;
    const expired = items.filter((i) => i.published && i.entitlement.status !== 'active').length;
    const published = items.filter((i) => i.published).length;
    const drafted = items.filter((i) => i.status === 'draft' && !i.published).length;
    return { total, active, expired, published, drafted };
  }, [items]);

  // Filtered List
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Status filter
      if (statusFilter === 'active' && (item.entitlement.status !== 'active' || !item.published)) return false;
      if (statusFilter === 'expired' && (!item.published || item.entitlement.status === 'active')) return false;
      if (statusFilter === 'drafted' && (item.published || item.status !== 'draft')) return false;

      // Search query
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const nameMatch = (item.projectName || item.businessName || '').toLowerCase().includes(q);
      const typeMatch = (item.projectType || '').toLowerCase().includes(q);
      const templateMatch = (item.template || item.businessType || '').toLowerCase().includes(q);
      return nameMatch || typeMatch || templateMatch;
    });
  }, [items, statusFilter, searchQuery]);

  const isEmpty = useMemo(() => !loading && items.length === 0, [items.length, loading]);

  const handlePublish = async (item: WebsiteItem) => {
    setPublishingId(item.id);
    try {
      await publishProject(item.id);
      await load();
    } catch (e) {
      setItemErrors((prev) => ({
        ...prev,
        [item.id]: getFriendlyError(e, 'server'),
      }));
    } finally {
      setPublishingId(null);
    }
  };

  const getProjectIcon = (type: WebsiteItem['projectType']) => {
    if (type === 'business-card') {
      return <CreditCardIcon sx={{ color: '#ffffff', fontSize: 22 }} />;
    }
    if (type === 'mini-site') {
      return <LanguageIcon sx={{ color: '#ffffff', fontSize: 22 }} />;
    }
    return <LayersIcon sx={{ color: '#ffffff', fontSize: 22 }} />;
  };

  const getProjectGradient = (type: WebsiteItem['projectType']) => {
    if (type === 'business-card') {
      return 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)';
    }
    if (type === 'mini-site') {
      return 'linear-gradient(135deg, #0284c7 0%, #38bdf8 100%)';
    }
    return 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)';
  };

  return (
    <Box sx={{ py: { xs: 4, md: 8 }, bgcolor: 'background.default', minHeight: 'calc(100vh - 72px)' }}>
      <Container maxWidth="lg">
        {/* Header Title Section */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          gap={2}
          mb={4}
        >
          <Box>
            <Typography
              variant="h3"
              fontWeight={900}
              sx={{
                letterSpacing: '-0.03em',
                fontSize: { xs: '2rem', sm: '2.5rem' },
                background: isDark
                  ? 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)'
                  : 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              My Projects & Websites
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
              Manage, edit, publish, and track entitlement validity for all your digital assets.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5}>
            <Button
              variant="outlined"
              size="medium"
              startIcon={<RefreshIcon />}
              onClick={() => void load()}
              disabled={loading}
              sx={{
                borderRadius: 4,
                fontWeight: 700,
                borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
                color: 'text.primary',
              }}
            >
              Refresh
            </Button>
            <Button
              component={RouterLink}
              to="/create-project"
              variant="contained"
              size="medium"
              startIcon={<AutoAwesomeIcon />}
              sx={{
                borderRadius: 4,
                fontWeight: 800,
                px: 3,
                background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                boxShadow: '0 4px 14px rgba(79, 70, 229, 0.4)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #4338ca, #db2777)',
                },
              }}
            >
              Create Project
            </Button>
          </Stack>
        </Stack>

        {/* TOP SUMMARY STAT CARDS */}
        {!isEmpty && (
          <Grid container spacing={2.5} sx={{ mb: 4 }}>
            {/* Total Projects */}
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(15, 23, 42, 0.6) 100%)'
                    : 'linear-gradient(135deg, rgba(99, 102, 241, 0.06) 0%, #ffffff 100%)',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(99, 102, 241, 0.2)',
                  boxShadow: isDark ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '0 10px 30px -10px rgba(99, 102, 241, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: isDark
                      ? '0 15px 35px -10px rgba(99, 102, 241, 0.3)'
                      : '0 15px 35px -10px rgba(99, 102, 241, 0.2)',
                  },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '12px',
                      bgcolor: 'rgba(99, 102, 241, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#818cf8',
                    }}
                  >
                    <FolderIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Chip
                    label="All Formats"
                    size="small"
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.7rem',
                      bgcolor: 'rgba(99, 102, 241, 0.15)',
                      color: '#818cf8',
                      height: 22,
                    }}
                  />
                </Stack>
                <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5 }}>
                  Total Projects
                </Typography>
                <Typography
                  variant="h3"
                  fontWeight={900}
                  sx={{
                    letterSpacing: '-0.03em',
                    fontSize: '2.4rem',
                    color: isDark ? '#ffffff' : '#0f172a',
                  }}
                >
                  {stats.total}
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    height: 4,
                    borderRadius: 2,
                    background: 'linear-gradient(90deg, #6366f1, transparent)',
                  }}
                />
              </Paper>
            </Grid>

            {/* Active Plans */}
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(15, 23, 42, 0.6) 100%)'
                    : 'linear-gradient(135deg, rgba(16, 185, 129, 0.06) 0%, #ffffff 100%)',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(16, 185, 129, 0.35)' : 'rgba(16, 185, 129, 0.25)',
                  boxShadow: isDark ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '0 10px 30px -10px rgba(16, 185, 129, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: isDark
                      ? '0 15px 35px -10px rgba(16, 185, 129, 0.3)'
                      : '0 15px 35px -10px rgba(16, 185, 129, 0.2)',
                  },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '12px',
                      bgcolor: 'rgba(16, 185, 129, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#10b981',
                    }}
                  >
                    <CheckCircleIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Chip
                    label="90-Day Access"
                    size="small"
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.7rem',
                      bgcolor: 'rgba(16, 185, 129, 0.15)',
                      color: '#10b981',
                      height: 22,
                    }}
                  />
                </Stack>
                <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5 }}>
                  Active Plans
                </Typography>
                <Typography
                  variant="h3"
                  fontWeight={900}
                  sx={{
                    letterSpacing: '-0.03em',
                    fontSize: '2.4rem',
                    color: '#10b981',
                  }}
                >
                  {stats.active}
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    height: 4,
                    borderRadius: 2,
                    background: 'linear-gradient(90deg, #10b981, transparent)',
                  }}
                />
              </Paper>
            </Grid>

            {/* Plan Expired */}
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(15, 23, 42, 0.6) 100%)'
                    : 'linear-gradient(135deg, rgba(245, 158, 11, 0.06) 0%, #ffffff 100%)',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(245, 158, 11, 0.35)' : 'rgba(245, 158, 11, 0.25)',
                  boxShadow: isDark ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '0 10px 30px -10px rgba(245, 158, 11, 0.1)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: isDark
                      ? '0 15px 35px -10px rgba(245, 158, 11, 0.3)'
                      : '0 15px 35px -10px rgba(245, 158, 11, 0.2)',
                  },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '12px',
                      bgcolor: 'rgba(245, 158, 11, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#f59e0b',
                    }}
                  >
                    <HourglassEmptyIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Chip
                    label="Renew Needed"
                    size="small"
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.7rem',
                      bgcolor: 'rgba(245, 158, 11, 0.15)',
                      color: '#f59e0b',
                      height: 22,
                    }}
                  />
                </Stack>
                <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5 }}>
                  Plan Expired
                </Typography>
                <Typography
                  variant="h3"
                  fontWeight={900}
                  sx={{
                    letterSpacing: '-0.03em',
                    fontSize: '2.4rem',
                    color: '#f59e0b',
                  }}
                >
                  {stats.expired}
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    height: 4,
                    borderRadius: 2,
                    background: 'linear-gradient(90deg, #f59e0b, transparent)',
                  }}
                />
              </Paper>
            </Grid>

            {/* Drafted Projects */}
            <Grid item xs={12} sm={6} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: isDark
                    ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.14) 0%, rgba(15, 23, 42, 0.6) 100%)'
                    : 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, #ffffff 100%)',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(99, 102, 241, 0.35)' : 'rgba(99, 102, 241, 0.25)',
                  boxShadow: isDark ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '0 10px 30px -10px rgba(99, 102, 241, 0.12)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: isDark
                      ? '0 15px 35px -10px rgba(99, 102, 241, 0.35)'
                      : '0 15px 35px -10px rgba(99, 102, 241, 0.22)',
                  },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '12px',
                      bgcolor: 'rgba(99, 102, 241, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#6366f1',
                    }}
                  >
                    <FolderIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Chip
                    label="Payment Pending"
                    size="small"
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.7rem',
                      bgcolor: 'rgba(99, 102, 241, 0.15)',
                      color: '#6366f1',
                      height: 22,
                    }}
                  />
                </Stack>
                <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5 }}>
                  Drafted Projects
                </Typography>
                <Typography
                  variant="h3"
                  fontWeight={900}
                  sx={{
                    letterSpacing: '-0.03em',
                    fontSize: '2.4rem',
                    color: '#6366f1',
                  }}
                >
                  {stats.drafted}
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    height: 4,
                    borderRadius: 2,
                    background: 'linear-gradient(90deg, #6366f1, transparent)',
                  }}
                />
              </Paper>
            </Grid>
          </Grid>
        )}

        {/* SEARCH & FILTER TABS BAR */}
        {!isEmpty && (
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 4,
              borderRadius: 5,
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            }}
          >
            <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" gap={2}>
              {/* Filter Tabs */}
              <Tabs
                value={statusFilter}
                onChange={(_, v) => setStatusFilter(v)}
                variant="scrollable"
                scrollButtons="auto"
                sx={{
                  '& .MuiTabs-indicator': {
                    bgcolor: '#4f46e5',
                    height: 3,
                    borderRadius: 2,
                  },
                }}
              >
                <Tab label={`All (${stats.total})`} value="all" sx={{ fontWeight: 700, textTransform: 'none' }} />
                <Tab label={`Active (${stats.active})`} value="active" sx={{ fontWeight: 700, textTransform: 'none' }} />
                <Tab label={`Drafted (${stats.drafted})`} value="drafted" sx={{ fontWeight: 700, textTransform: 'none' }} />
                <Tab label={`Expired (${stats.expired})`} value="expired" sx={{ fontWeight: 700, textTransform: 'none' }} />
              </Tabs>

              {/* Search Input */}
              <TextField
                size="small"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 4,
                    width: { xs: '100%', md: 260 },
                    bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                  },
                }}
              />
            </Stack>
          </Paper>
        )}

        {pageError && (
          <Box sx={{ mb: 3 }}>
            <ActionableErrorAlert error={pageError} onRetry={load} onDismiss={() => setPageError(null)} />
          </Box>
        )}

        {loading && items.length === 0 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
            <CircularProgress size={44} />
          </Box>
        )}

        {isEmpty && !pageError && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 6 },
              textAlign: 'center',
              borderRadius: 6,
              bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            }}
          >
            <Typography variant="h5" fontWeight={800} gutterBottom>
              No Paid Projects Yet
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 4, maxWidth: 480, mx: 'auto' }}>
              Build a custom business card, mini site, or full website to unlock 90 days of source code downloads and hosting.
            </Typography>
            <Button
              component={RouterLink}
              to="/create-project"
              variant="contained"
              size="large"
              sx={{
                borderRadius: 8,
                px: 4,
                fontWeight: 800,
                background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
              }}
            >
              Start Building Now
            </Button>
          </Paper>
        )}

        {/* PROJECT ITEMS LIST */}
        <Stack spacing={3}>
          {filteredItems.map((item) => {
            const isDraft = item.status === 'draft' && !item.published;
            const isManualReviewPending = item.manualPaymentReview?.status === 'pending';
            const isManualReviewRejected = item.manualPaymentReview?.status === 'rejected';
            const isExpired = item.published && item.entitlement.status !== 'active';
            const isActive = item.published && item.entitlement.status === 'active';
            const daysLeft = item.entitlement.daysLeft;
            const progressValue = isActive ? Math.min(100, Math.max(0, (daysLeft / 365) * 100)) : 0;

            return (
              <Paper
                key={item.id}
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 3.5 },
                  borderRadius: 6,
                  bgcolor: isDark
                    ? isDraft
                      ? 'rgba(79, 70, 229, 0.05)'
                      : isExpired
                      ? 'rgba(245, 158, 11, 0.02)'
                      : 'rgba(255, 255, 255, 0.03)'
                    : isDraft
                    ? 'rgba(79, 70, 229, 0.03)'
                    : isExpired
                    ? '#fffdfa'
                    : '#ffffff',
                  border: '1.5px solid',
                  borderColor: isExpired
                    ? isDark
                      ? 'rgba(245, 158, 11, 0.35)'
                      : 'rgba(245, 158, 11, 0.45)'
                    : isDraft
                    ? isDark
                      ? 'rgba(79, 70, 229, 0.45)'
                      : 'rgba(79, 70, 229, 0.35)'
                    : isDark
                    ? 'rgba(255, 255, 255, 0.08)'
                    : 'rgba(0, 0, 0, 0.08)',
                  boxShadow: isDark
                    ? 'none'
                    : isExpired
                    ? '0 10px 30px -10px rgba(245, 158, 11, 0.15)'
                    : isDraft
                    ? '0 10px 30px -10px rgba(79, 70, 229, 0.15)'
                    : '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    borderColor: isExpired ? '#f59e0b' : isDraft ? '#6366f1' : '#4f46e5',
                    boxShadow: isDark
                      ? '0 15px 35px -10px rgba(0, 0, 0, 0.5)'
                      : '0 15px 35px -10px rgba(79, 70, 229, 0.12)',
                  },
                }}
              >
                {itemErrors[item.id] && (
                  <Box sx={{ mb: 2 }}>
                    <ActionableErrorAlert
                      error={itemErrors[item.id]}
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

                <Grid container spacing={3} alignItems="center">
                  {/* Left Column: Avatar & Details */}
                  <Grid item xs={12} md={5}>
                    <Stack direction="row" spacing={2.5} alignItems="center">
                      <Avatar
                        sx={{
                          width: 52,
                          height: 52,
                          borderRadius: '16px',
                          background: getProjectGradient(item.projectType),
                          boxShadow: '0 8px 16px rgba(0,0,0,0.15)',
                          flexShrink: 0,
                        }}
                      >
                        {getProjectIcon(item.projectType)}
                      </Avatar>

                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          variant="h6"
                          fontWeight={800}
                          noWrap
                          sx={{ letterSpacing: '-0.01em', color: 'text.primary', mb: 0.5 }}
                        >
                          {item.projectName || item.businessName}
                        </Typography>

                        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" gap={0.5}>
                          <Chip
                            label={item.projectType.replace('-', ' ')}
                            size="small"
                            sx={{
                              fontWeight: 800,
                              fontSize: '0.7rem',
                              textTransform: 'uppercase',
                              bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
                              height: 22,
                            }}
                          />
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            Template: <strong>{item.template || item.businessType}</strong>
                          </Typography>
                        </Stack>

                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                          Updated: {new Date(item.updatedAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>

                  {/* Middle Column: Entitlement & Status Bar */}
                  <Grid item xs={12} md={3.5}>
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: 4,
                        bgcolor: isDark
                          ? isDraft
                            ? 'rgba(99, 102, 241, 0.12)'
                            : isExpired
                            ? 'rgba(245, 158, 11, 0.08)'
                            : 'rgba(255, 255, 255, 0.02)'
                          : isDraft
                          ? 'rgba(99, 102, 241, 0.08)'
                          : isExpired
                          ? 'rgba(245, 158, 11, 0.06)'
                          : 'rgba(0, 0, 0, 0.02)',
                        border: '1px solid',
                        borderColor: isExpired
                          ? 'rgba(245, 158, 11, 0.25)'
                          : isDraft
                          ? 'rgba(99, 102, 241, 0.3)'
                          : isDark
                          ? 'rgba(255, 255, 255, 0.05)'
                          : 'rgba(0, 0, 0, 0.05)',
                      }}
                    >
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                        <Chip
                          icon={
                            isManualReviewPending ? (
                              <HourglassEmptyIcon sx={{ fontSize: '14px !important' }} />
                            ) : isManualReviewRejected ? (
                              <DeleteOutlineIcon sx={{ fontSize: '14px !important' }} />
                            ) : isDraft ? (
                              <FolderIcon sx={{ fontSize: '14px !important' }} />
                            ) : isExpired ? (
                              <HourglassEmptyIcon sx={{ fontSize: '14px !important' }} />
                            ) : (
                              <CheckCircleIcon sx={{ fontSize: '14px !important' }} />
                            )
                          }
                          label={
                            isManualReviewPending
                              ? 'Under Review'
                              : isManualReviewRejected
                                ? 'Review Rejected'
                                : isDraft
                                  ? 'Draft Saved'
                                  : isExpired
                                    ? 'Plan Expired'
                                    : 'Active Plan'
                          }
                          size="small"
                          sx={{
                            fontWeight: 800,
                            fontSize: '0.72rem',
                            bgcolor: isDraft
                              ? 'rgba(99, 102, 241, 0.15)'
                              : isExpired
                              ? 'rgba(245, 158, 11, 0.15)'
                              : 'rgba(16, 185, 129, 0.15)',
                            color: isManualReviewPending
                              ? '#f59e0b'
                              : isManualReviewRejected
                                ? '#ef4444'
                                : isDraft
                                  ? '#6366f1'
                                  : isExpired
                                    ? '#f59e0b'
                                    : '#10b981',
                            height: 22,
                          }}
                        />
                        <Typography
                          variant="caption"
                          fontWeight={800}
                          color={
                            isManualReviewPending
                              ? '#f59e0b'
                              : isManualReviewRejected
                                ? '#ef4444'
                                : isDraft
                                  ? '#6366f1'
                                  : isExpired
                                    ? '#f59e0b'
                                    : '#10b981'
                          }
                        >
                          {isManualReviewPending
                            ? 'Admin verification in progress'
                            : isManualReviewRejected
                              ? item.manualPaymentReview?.rejectionReason || 'Payment proof rejected'
                              : isDraft
                                ? 'Payment Pending'
                                : isExpired
                                  ? 'Renew Needed'
                                  : `${daysLeft} Days Left`}
                        </Typography>
                      </Stack>

                      <LinearProgress
                        variant="determinate"
                        value={progressValue}
                        sx={{
                          height: 6,
                          borderRadius: 3,
                          bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: isDraft ? '#6366f1' : isExpired ? '#f59e0b' : '#10b981',
                            borderRadius: 3,
                          },
                        }}
                      />
                    </Box>
                  </Grid>

                  {/* Right Column: Action Buttons */}
                  <Grid item xs={12} md={3.5} sx={{ textAlign: { md: 'right' } }}>
                    <Stack direction="row" spacing={1} justifyContent={{ xs: 'flex-start', md: 'flex-end' }} flexWrap="wrap" gap={1}>
                      <Button
                        component={RouterLink}
                        to={`/build/${item.template || item.businessType}?projectId=${item.id}`}
                        variant="outlined"
                        size="small"
                        startIcon={<EditIcon />}
                        sx={{ borderRadius: 3, fontWeight: 700, px: 2, height: 36 }}
                      >
                        Edit
                      </Button>

                      {isManualReviewPending ? (
                        <Button
                          size="small"
                          variant="outlined"
                          disabled
                          startIcon={<HourglassEmptyIcon />}
                          sx={{ borderRadius: 3, fontWeight: 700, px: 2, height: 36 }}
                        >
                          Under Review
                        </Button>
                      ) : isManualReviewRejected ? (
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => setRenewingItem(item)}
                          startIcon={<PublishIcon />}
                          sx={{
                            borderRadius: 3,
                            fontWeight: 800,
                            px: 2.5,
                            height: 36,
                            background: 'linear-gradient(45deg, #ef4444, #f59e0b)',
                            boxShadow: '0 4px 14px rgba(239, 68, 68, 0.35)',
                            '&:hover': {
                              background: 'linear-gradient(45deg, #dc2626, #d97706)',
                            },
                          }}
                        >
                          Resubmit Payment
                        </Button>
                      ) : isDraft ? (
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => setRenewingItem(item)}
                          startIcon={<PublishIcon />}
                          sx={{
                            borderRadius: 3,
                            fontWeight: 800,
                            px: 2.5,
                            height: 36,
                            background: 'linear-gradient(45deg, #4f46e5, #8b5cf6)',
                            boxShadow: '0 4px 14px rgba(79, 70, 229, 0.4)',
                            '&:hover': {
                              background: 'linear-gradient(45deg, #4338ca, #7c3aed)',
                            },
                          }}
                        >
                          Pay & Publish
                        </Button>
                      ) : !isExpired ? (
                        <>
                          {!item.published && (
                            <Button
                              size="small"
                              variant="outlined"
                              disabled={publishingId === item.id}
                              onClick={() => void handlePublish(item)}
                              startIcon={<PublishIcon />}
                              sx={{ borderRadius: 3, fontWeight: 700, height: 36 }}
                            >
                              {publishingId === item.id ? 'Publishing…' : 'Publish'}
                            </Button>
                          )}

                          {item.liveUrl && (
                            <Button
                              size="small"
                              variant="outlined"
                              color="success"
                              component="a"
                              href={item.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              startIcon={<LaunchIcon />}
                              sx={{ borderRadius: 3, fontWeight: 700, height: 36 }}
                            >
                              Live Site
                            </Button>
                          )}
                        </>
                      ) : (
                        <Button
                          size="small"
                          variant="contained"
                          onClick={() => setRenewingItem(item)}
                          startIcon={<AutorenewIcon />}
                          sx={{
                            borderRadius: 3,
                            fontWeight: 800,
                            px: 2.5,
                            height: 36,
                            background: 'linear-gradient(45deg, #f59e0b, #ec4899)',
                            boxShadow: '0 4px 14px rgba(245, 158, 11, 0.4)',
                            '&:hover': {
                              background: 'linear-gradient(45deg, #d97706, #db2777)',
                            },
                          }}
                        >
                          Renew Plan
                        </Button>
                      )}

                      <Button
                        size="small"
                        color="error"
                        onClick={async () => {
                          if (confirm('Are you sure you want to delete this project?')) {
                            await deleteProject(item.id);
                            await load();
                          }
                        }}
                        sx={{ minWidth: 36, px: 1, borderRadius: 3, height: 36 }}
                      >
                        <DeleteOutlineIcon fontSize="small" />
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
              </Paper>
            );
          })}
        </Stack>

        {renewingItem && (
          <PaymentDialog
            open
            projectId={renewingItem.id}
            businessName={renewingItem.businessName || renewingItem.projectName}
            onClose={() => setRenewingItem(null)}
            onPaid={async () => {
              setRenewingItem(null);
              await load();
            }}
            onManualSubmitted={async () => {
              setRenewingItem(null);
              await load();
            }}
          />
        )}
      </Container>
    </Box>
  );
}
