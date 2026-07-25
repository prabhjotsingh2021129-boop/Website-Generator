import { useEffect, useMemo, useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  InputAdornment,
  Paper,
  MenuItem,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import EditIcon from '@mui/icons-material/Edit';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FolderIcon from '@mui/icons-material/Folder';
import LanguageIcon from '@mui/icons-material/Language';
import LayersIcon from '@mui/icons-material/Layers';
import PaymentsIcon from '@mui/icons-material/Payments';
import PeopleIcon from '@mui/icons-material/People';
import RefreshIcon from '@mui/icons-material/Refresh';
import SaveIcon from '@mui/icons-material/Save';
import SearchIcon from '@mui/icons-material/Search';

import {
  adminUnpublishProject,
  adminUpdateProject,
  getAdminPricing,
  getAdminUsersProjects,
  updateAdminPricing,
  type AdminPricingMatrixInr,
  type AdminProjectRow,
  type AdminUsersProjectsResponse,
  type AdminUserProjectsRow,
} from '@/services/api/billingApi';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';

function paymentChipStyle(status: 'pending' | 'paid' | 'failed' | 'refunded') {
  if (status === 'paid') {
    return {
      bgcolor: 'rgba(16, 185, 129, 0.15)',
      color: '#10b981',
      borderColor: 'rgba(16, 185, 129, 0.3)',
      label: 'Paid',
    };
  }
  if (status === 'pending') {
    return {
      bgcolor: 'rgba(245, 158, 11, 0.15)',
      color: '#f59e0b',
      borderColor: 'rgba(245, 158, 11, 0.3)',
      label: 'Pending',
    };
  }
  if (status === 'failed') {
    return {
      bgcolor: 'rgba(239, 68, 68, 0.15)',
      color: '#ef4444',
      borderColor: 'rgba(239, 68, 68, 0.3)',
      label: 'Failed',
    };
  }
  return {
    bgcolor: 'rgba(148, 163, 184, 0.15)',
    color: '#94a3b8',
    borderColor: 'rgba(148, 163, 184, 0.3)',
    label: 'Refunded',
  };
}

export function AdminPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FriendlyError | null>(null);
  const [data, setData] = useState<AdminUsersProjectsResponse | null>(null);
  const [pricing, setPricing] = useState<AdminPricingMatrixInr | null>(null);
  const [savingPricing, setSavingPricing] = useState(false);
  const [actionLoadingProjectId, setActionLoadingProjectId] = useState<string | null>(null);
  const [editState, setEditState] = useState<{
    open: boolean;
    projectId: string;
    projectName: string;
    template: string;
    status: 'draft' | 'ready';
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
    published: boolean;
  }>({
    open: false,
    projectId: '',
    projectName: '',
    template: '',
    status: 'draft',
    paymentStatus: 'pending',
    published: false,
  });

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [userFilter, setUserFilter] = useState<'all' | 'paid' | 'pending'>('all');

  const fetchAdminData = () => {
    setLoading(true);
    setError(null);
    getAdminUsersProjects()
      .then((res) => {
        setData(res);
      })
      .catch((e) => {
        setError(getFriendlyError(e, 'server'));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchPricing = () => {
    getAdminPricing()
      .then((res) => setPricing(res.matrixInr))
      .catch((e) => setError(getFriendlyError(e, 'server')));
  };

  useEffect(() => {
    fetchAdminData();
    fetchPricing();
  }, []);

  const handlePricingCellChange = (
    projectType: 'business-card' | 'mini-site' | 'website',
    duration: 1 | 2 | 5,
    value: string,
  ) => {
    const parsed = Number(value);
    setPricing((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        [projectType]: {
          ...prev[projectType],
          [duration]: Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 1,
        },
      };
    });
  };

  const savePricing = async () => {
    if (!pricing) return;
    setSavingPricing(true);
    try {
      const res = await updateAdminPricing(pricing);
      setPricing(res.matrixInr);
    } catch (e) {
      setError(getFriendlyError(e, 'server'));
    } finally {
      setSavingPricing(false);
    }
  };

  const rows = useMemo<AdminUserProjectsRow[]>(() => data?.items ?? [], [data]);

  // Filtered User Rows
  const filteredRows = useMemo(() => {
    return rows.filter((user) => {
      // User filter tab
      if (userFilter === 'paid' && user.paymentSummary.paid === 0) return false;
      if (userFilter === 'pending' && user.paymentSummary.pending === 0) return false;

      // Search query
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      const nameMatch = (user.name || '').toLowerCase().includes(q);
      const emailMatch = (user.email || '').toLowerCase().includes(q);
      const phoneMatch = (user.phone || '').toLowerCase().includes(q);
      const projectMatch = user.projects.some((p) => p.projectName.toLowerCase().includes(q));
      return nameMatch || emailMatch || phoneMatch || projectMatch;
    });
  }, [rows, userFilter, searchQuery]);

  const conversionRate = useMemo(() => {
    if (!data?.totals.projects) return 0;
    return Math.round((data.totals.paidProjects / data.totals.projects) * 100);
  }, [data]);

  const getProjectTypeIcon = (type: string) => {
    if (type === 'business-card') return <CreditCardIcon sx={{ fontSize: 16, color: '#a855f7' }} />;
    if (type === 'mini-site') return <LanguageIcon sx={{ fontSize: 16, color: '#38bdf8' }} />;
    return <LayersIcon sx={{ fontSize: 16, color: '#ec4899' }} />;
  };

  const replaceProjectInState = (updated: AdminProjectRow) => {
    setData((prev) => {
      if (!prev) return prev;
      const items = prev.items.map((user) => ({
        ...user,
        projects: user.projects.map((project) =>
          project.id === updated.id
            ? { ...project, ...updated, updatedAt: String(updated.updatedAt) }
            : project,
        ),
      }));
      return { ...prev, items };
    });
  };

  const handleUnpublish = async (projectId: string) => {
    setActionLoadingProjectId(projectId);
    try {
      const response = await adminUnpublishProject(projectId);
      replaceProjectInState(response.project);
    } catch (e) {
      setError(getFriendlyError(e, 'server'));
    } finally {
      setActionLoadingProjectId(null);
    }
  };

  const handleSaveProjectEdit = async () => {
    if (!editState.projectId) return;
    setActionLoadingProjectId(editState.projectId);
    try {
      const response = await adminUpdateProject(editState.projectId, {
        projectName: editState.projectName,
        template: editState.template,
        status: editState.status,
        paymentStatus: editState.paymentStatus,
        published: editState.published,
      });
      replaceProjectInState(response.project);
      setEditState((prev) => ({ ...prev, open: false }));
    } catch (e) {
      setError(getFriendlyError(e, 'server'));
    } finally {
      setActionLoadingProjectId(null);
    }
  };

  if (loading && !data) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress size={44} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error" sx={{ borderRadius: 4 }}>
          {error.message}
        </Alert>
      </Container>
    );
  }

  return (
    <Box sx={{ py: { xs: 4, md: 8 }, bgcolor: 'background.default', minHeight: 'calc(100vh - 72px)' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          gap={2}
          mb={4}
        >
          <Box>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
              <Chip
                icon={<AdminPanelSettingsIcon sx={{ fontSize: 16 }} />}
                label="Super Admin Console"
                size="small"
                sx={{
                  fontWeight: 800,
                  bgcolor: 'rgba(99, 102, 241, 0.15)',
                  color: '#818cf8',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                }}
              />
            </Stack>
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
              Admin Control Center
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>
              Platform overview of registered users, project creation, and Razorpay payment states.
            </Typography>
          </Box>

          <Button
            variant="outlined"
            size="medium"
            startIcon={<RefreshIcon />}
            onClick={fetchAdminData}
            disabled={loading}
            sx={{
              borderRadius: 4,
              fontWeight: 700,
              px: 3,
              borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)',
              color: 'text.primary',
            }}
          >
            Refresh Data
          </Button>
        </Stack>

        {/* TOP METRICS GRID */}
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          {/* Users Stat */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '20px',
                background: isDark
                  ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(15, 23, 42, 0.6) 100%)'
                  : 'linear-gradient(135deg, rgba(99, 102, 241, 0.06) 0%, #ffffff 100%)',
                border: '1px solid',
                borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(99, 102, 241, 0.2)',
                boxShadow: isDark ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '0 10px 30px -10px rgba(99, 102, 241, 0.1)',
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
                  <PeopleIcon sx={{ fontSize: 22 }} />
                </Box>
                <Chip label="User Accounts" size="small" sx={{ fontWeight: 800, fontSize: '0.7rem' }} />
              </Stack>
              <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5 }}>
                Total Registered Users
              </Typography>
              <Typography variant="h3" fontWeight={900} sx={{ letterSpacing: '-0.03em', fontSize: '2.4rem' }}>
                {data?.totals.users ?? 0}
              </Typography>
            </Paper>
          </Grid>

          {/* Projects Stat */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '20px',
                background: isDark
                  ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.12) 0%, rgba(15, 23, 42, 0.6) 100%)'
                  : 'linear-gradient(135deg, rgba(168, 85, 247, 0.06) 0%, #ffffff 100%)',
                border: '1px solid',
                borderColor: isDark ? 'rgba(168, 85, 247, 0.3)' : 'rgba(168, 85, 247, 0.2)',
                boxShadow: isDark ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '0 10px 30px -10px rgba(168, 85, 247, 0.1)',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: '12px',
                    bgcolor: 'rgba(168, 85, 247, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#c084fc',
                  }}
                >
                  <FolderIcon sx={{ fontSize: 22 }} />
                </Box>
                <Chip label="Total Created" size="small" sx={{ fontWeight: 800, fontSize: '0.7rem' }} />
              </Stack>
              <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5 }}>
                Total Projects Built
              </Typography>
              <Typography variant="h3" fontWeight={900} sx={{ letterSpacing: '-0.03em', fontSize: '2.4rem' }}>
                {data?.totals.projects ?? 0}
              </Typography>
            </Paper>
          </Grid>

          {/* Paid Projects Stat */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '20px',
                background: isDark
                  ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(15, 23, 42, 0.6) 100%)'
                  : 'linear-gradient(135deg, rgba(16, 185, 129, 0.06) 0%, #ffffff 100%)',
                border: '1px solid',
                borderColor: isDark ? 'rgba(16, 185, 129, 0.35)' : 'rgba(16, 185, 129, 0.25)',
                boxShadow: isDark ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '0 10px 30px -10px rgba(16, 185, 129, 0.1)',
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
                  label="Paid Passes"
                  size="small"
                  sx={{
                    fontWeight: 800,
                    fontSize: '0.7rem',
                    bgcolor: 'rgba(16, 185, 129, 0.15)',
                    color: '#10b981',
                  }}
                />
              </Stack>
              <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5 }}>
                Paid & Active Entitlements
              </Typography>
              <Typography
                variant="h3"
                fontWeight={900}
                sx={{ letterSpacing: '-0.03em', fontSize: '2.4rem', color: '#10b981' }}
              >
                {data?.totals.paidProjects ?? 0}
              </Typography>
            </Paper>
          </Grid>

          {/* Conversion Rate Stat */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '20px',
                background: isDark
                  ? 'linear-gradient(135deg, rgba(236, 72, 153, 0.12) 0%, rgba(15, 23, 42, 0.6) 100%)'
                  : 'linear-gradient(135deg, rgba(236, 72, 153, 0.06) 0%, #ffffff 100%)',
                border: '1px solid',
                borderColor: isDark ? 'rgba(236, 72, 153, 0.35)' : 'rgba(236, 72, 153, 0.25)',
                boxShadow: isDark ? '0 10px 30px -10px rgba(0,0,0,0.5)' : '0 10px 30px -10px rgba(236, 72, 153, 0.1)',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: '12px',
                    bgcolor: 'rgba(236, 72, 153, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ec4899',
                  }}
                >
                  <PaymentsIcon sx={{ fontSize: 22 }} />
                </Box>
                <Chip
                  label="Paid Ratio"
                  size="small"
                  sx={{
                    fontWeight: 800,
                    fontSize: '0.7rem',
                    bgcolor: 'rgba(236, 72, 153, 0.15)',
                    color: '#ec4899',
                  }}
                />
              </Stack>
              <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5 }}>
                Paid Conversion Rate
              </Typography>
              <Typography
                variant="h3"
                fontWeight={900}
                sx={{ letterSpacing: '-0.03em', fontSize: '2.4rem', color: '#ec4899' }}
              >
                {conversionRate}%
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 5,
            bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'center' }}
            gap={2}
            sx={{ mb: 2 }}
          >
            <Box>
              <Typography variant="h6" fontWeight={800}>
                Pricing Control (INR)
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Update checkout amount for each project type and duration. Useful for live testing (e.g. set Rs.1).
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={() => void savePricing()}
              disabled={!pricing || savingPricing}
            >
              {savingPricing ? 'Saving...' : 'Save Pricing'}
            </Button>
          </Stack>
          {pricing && (
            <Grid container spacing={1.5}>
              {(['business-card', 'mini-site', 'website'] as const).map((projectType) =>
                ([1, 2, 5] as const).map((years) => (
                  <Grid item xs={12} sm={6} md={4} key={`${projectType}-${years}`}>
                    <TextField
                      type="number"
                      label={`${projectType} • ${years} year`}
                      value={pricing[projectType][years]}
                      onChange={(e) => handlePricingCellChange(projectType, years, e.target.value)}
                      inputProps={{ min: 1 }}
                      fullWidth
                    />
                  </Grid>
                )),
              )}
            </Grid>
          )}
        </Paper>

        {/* SEARCH & FILTER CONTROLS */}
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
            <Tabs
              value={userFilter}
              onChange={(_, v) => setUserFilter(v)}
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
              <Tab label={`All Users (${rows.length})`} value="all" sx={{ fontWeight: 700, textTransform: 'none' }} />
              <Tab
                label={`With Paid Projects (${rows.filter((r) => r.paymentSummary.paid > 0).length})`}
                value="paid"
                sx={{ fontWeight: 700, textTransform: 'none' }}
              />
              <Tab
                label={`With Pending Orders (${rows.filter((r) => r.paymentSummary.pending > 0).length})`}
                value="pending"
                sx={{ fontWeight: 700, textTransform: 'none' }}
              />
            </Tabs>

            <TextField
              size="small"
              placeholder="Search user, email, phone, project..."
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
                  width: { xs: '100%', md: 280 },
                  bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                },
              }}
            />
          </Stack>
        </Paper>

        {/* USER & PROJECT ACCORDION LIST */}
        <Stack spacing={2.5}>
          {filteredRows.map((user) => {
            const userIdentifier = user.name || user.email || user.phone || user.firebaseUid;
            const initial = userIdentifier.charAt(0).toUpperCase();

            return (
              <Accordion
                key={user.id}
                elevation={0}
                defaultExpanded
                sx={{
                  borderRadius: '20px !important',
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1.5px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                  overflow: 'hidden',
                  '&::before': { display: 'none' },
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'text.secondary' }} />}>
                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ sm: 'center' }}
                    width="100%"
                    pr={2}
                    gap={2}
                  >
                    {/* Left User Header */}
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar
                        sx={{
                          width: 44,
                          height: 44,
                          bgcolor: '#4f46e5',
                          fontWeight: 800,
                          fontSize: '1.2rem',
                        }}
                      >
                        {initial}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.01em' }}>
                          {userIdentifier}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {user.email || 'No email'} • {user.phone || 'No phone'}
                        </Typography>
                      </Box>
                    </Stack>

                    {/* Right Summary Chips */}
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" gap={0.5}>
                      <Chip
                        size="small"
                        label={`${user.projectCount} projects`}
                        sx={{ fontWeight: 800, bgcolor: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}
                      />
                      <Chip
                        size="small"
                        label={`Paid: ${user.paymentSummary.paid}`}
                        sx={{ fontWeight: 700, bgcolor: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}
                      />
                      {user.paymentSummary.pending > 0 && (
                        <Chip
                          size="small"
                          label={`Pending: ${user.paymentSummary.pending}`}
                          sx={{ fontWeight: 700, bgcolor: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}
                        />
                      )}
                    </Stack>
                  </Stack>
                </AccordionSummary>

                <AccordionDetails sx={{ px: 3, pb: 3, pt: 1 }}>
                  <Typography variant="subtitle2" fontWeight={800} color="text.secondary" sx={{ mb: 2 }}>
                    PROJECTS & ORDER ENTITLEMENTS
                  </Typography>

                  <Stack spacing={1.5}>
                    {user.projects.map((p) => {
                      const pChip = paymentChipStyle(p.paymentStatus);

                      return (
                        <Paper
                          key={p.id}
                          elevation={0}
                          sx={{
                            p: 2,
                            borderRadius: 4,
                            bgcolor: isDark ? 'rgba(0, 0, 0, 0.2)' : 'rgba(0, 0, 0, 0.02)',
                            border: '1px solid',
                            borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                          }}
                        >
                          <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            justifyContent="space-between"
                            alignItems={{ sm: 'center' }}
                            gap={1.5}
                          >
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.05)' }}>
                                {getProjectTypeIcon(p.type)}
                              </Box>
                              <Box>
                                <Typography variant="subtitle1" fontWeight={800}>
                                  {p.projectName}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Type: <strong style={{ textTransform: 'capitalize' }}>{p.type.replace('-', ' ')}</strong>
                                </Typography>
                              </Box>
                            </Stack>

                            <Stack direction="row" spacing={1} alignItems="center">
                              <Chip
                                size="small"
                                label={p.status.toUpperCase()}
                                sx={{
                                  fontWeight: 700,
                                  fontSize: '0.7rem',
                                  bgcolor: p.status === 'ready' ? 'rgba(99, 102, 241, 0.15)' : 'rgba(148, 163, 184, 0.15)',
                                  color: p.status === 'ready' ? '#818cf8' : '#94a3b8',
                                }}
                              />
                              <Chip
                                size="small"
                                label={pChip.label}
                                sx={{
                                  fontWeight: 800,
                                  fontSize: '0.7rem',
                                  bgcolor: pChip.bgcolor,
                                  color: pChip.color,
                                  border: '1px solid',
                                  borderColor: pChip.borderColor,
                                }}
                              />
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<EditIcon />}
                                onClick={() =>
                                  setEditState({
                                    open: true,
                                    projectId: p.id,
                                    projectName: p.projectName,
                                    template: p.template,
                                    status: p.status,
                                    paymentStatus: p.paymentStatus,
                                    published: p.published,
                                  })
                                }
                              >
                                Edit
                              </Button>
                              {p.published && (
                                <Button
                                  size="small"
                                  color="warning"
                                  variant="outlined"
                                  disabled={actionLoadingProjectId === p.id}
                                  onClick={() => void handleUnpublish(p.id)}
                                >
                                  Unpublish
                                </Button>
                              )}
                            </Stack>
                          </Stack>
                        </Paper>
                      );
                    })}
                  </Stack>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Stack>
        <Dialog
          open={editState.open}
          onClose={() => setEditState((prev) => ({ ...prev, open: false }))}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>Edit Project (Admin)</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label="Project Name"
                value={editState.projectName}
                onChange={(e) => setEditState((prev) => ({ ...prev, projectName: e.target.value }))}
                fullWidth
              />
              <TextField
                label="Template"
                value={editState.template}
                onChange={(e) => setEditState((prev) => ({ ...prev, template: e.target.value }))}
                fullWidth
              />
              <TextField
                select
                label="Status"
                value={editState.status}
                onChange={(e) =>
                  setEditState((prev) => ({ ...prev, status: e.target.value as 'draft' | 'ready' }))
                }
              >
                <MenuItem value="draft">draft</MenuItem>
                <MenuItem value="ready">ready</MenuItem>
              </TextField>
              <TextField
                select
                label="Payment Status"
                value={editState.paymentStatus}
                onChange={(e) =>
                  setEditState((prev) => ({
                    ...prev,
                    paymentStatus: e.target.value as 'pending' | 'paid' | 'failed' | 'refunded',
                  }))
                }
              >
                <MenuItem value="pending">pending</MenuItem>
                <MenuItem value="paid">paid</MenuItem>
                <MenuItem value="failed">failed</MenuItem>
                <MenuItem value="refunded">refunded</MenuItem>
              </TextField>
              <TextField
                select
                label="Published"
                value={editState.published ? 'true' : 'false'}
                onChange={(e) =>
                  setEditState((prev) => ({ ...prev, published: e.target.value === 'true' }))
                }
              >
                <MenuItem value="true">true</MenuItem>
                <MenuItem value="false">false</MenuItem>
              </TextField>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setEditState((prev) => ({ ...prev, open: false }))}>Cancel</Button>
            <Button
              variant="contained"
              onClick={() => void handleSaveProjectEdit()}
              disabled={actionLoadingProjectId === editState.projectId}
            >
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
