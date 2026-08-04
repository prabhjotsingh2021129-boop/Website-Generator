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
  Divider,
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
import { Link as RouterLink } from 'react-router-dom';
import RefreshIcon from '@mui/icons-material/Refresh';
import SaveIcon from '@mui/icons-material/Save';
import SearchIcon from '@mui/icons-material/Search';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PriceChangeIcon from '@mui/icons-material/PriceChange';

import {
  getAdminProject,
  adminUnpublishProject,
  getAdminManualPayments,
  reviewAdminManualPayment,
  adminUpdateProject,
  getAdminPricing,
  getAdminUsersProjects,
  updateAdminPricing,
  type AdminPricingMatrixInr,
  type ManualPaymentSubmissionItem,
  type AdminProjectRow,
  type AdminUsersProjectsResponse,
  type AdminUserProjectsRow,
} from '@/services/api/billingApi';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';

function paymentChipStyle(status: 'pending' | 'paid' | 'failed' | 'refunded') {
  if (status === 'paid') {
    return {
      bgcolor: 'rgba(16, 185, 129, 0.12)',
      color: '#10b981',
      borderColor: 'rgba(16, 185, 129, 0.3)',
      label: 'Paid',
    };
  }
  if (status === 'pending') {
    return {
      bgcolor: 'rgba(245, 158, 11, 0.12)',
      color: '#f59e0b',
      borderColor: 'rgba(245, 158, 11, 0.3)',
      label: 'Pending',
    };
  }
  if (status === 'failed') {
    return {
      bgcolor: 'rgba(239, 68, 68, 0.12)',
      color: '#ef4444',
      borderColor: 'rgba(239, 68, 68, 0.3)',
      label: 'Failed',
    };
  }
  return {
    bgcolor: 'rgba(148, 163, 184, 0.12)',
    color: '#94a3b8',
    borderColor: 'rgba(148, 163, 184, 0.3)',
    label: 'Refunded',
  };
}

function formatDate(value?: string | null): string {
  if (!value) return 'N/A';
  const dt = new Date(value);
  if (Number.isNaN(dt.getTime())) return 'N/A';
  return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function AdminPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FriendlyError | null>(null);
  const [data, setData] = useState<AdminUsersProjectsResponse | null>(null);
  const [pricing, setPricing] = useState<AdminPricingMatrixInr | null>(null);
  const [openPricingDialog, setOpenPricingDialog] = useState(false);
  const [savingPricing, setSavingPricing] = useState(false);
  const [manualPayments, setManualPayments] = useState<ManualPaymentSubmissionItem[]>([]);
  const [manualPaymentsStatusFilter, setManualPaymentsStatusFilter] = useState<
    'pending' | 'approved' | 'rejected'
  >('pending');
  const [loadingManualPayments, setLoadingManualPayments] = useState(false);
  const [reviewingSubmissionId, setReviewingSubmissionId] = useState<string | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<{
    open: boolean;
    src: string;
    title: string;
  }>({ open: false, src: '', title: '' });
  const [actionLoadingProjectId, setActionLoadingProjectId] = useState<string | null>(null);
  const [editState, setEditState] = useState<{
    open: boolean;
    projectId: string;
    projectName: string;
    businessName: string;
    title: string;
    type: 'business-card' | 'mini-site' | 'website';
    template: string;
    businessType: string;
    slug: string;
    status: 'draft' | 'ready';
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
    published: boolean;
    configDataText: string;
    dataText: string;
  }>({
    open: false,
    projectId: '',
    projectName: '',
    businessName: '',
    title: '',
    type: 'website',
    template: '',
    businessType: '',
    slug: '',
    status: 'draft',
    paymentStatus: 'pending',
    published: false,
    configDataText: '{}',
    dataText: '{}',
  });
  const [editJsonError, setEditJsonError] = useState<string | null>(null);

  // Search & Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [userFilter, setUserFilter] = useState<'all' | 'paid' | 'drafted' | 'expired'>('all');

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

  const fetchManualPayments = (status: 'pending' | 'approved' | 'rejected' = manualPaymentsStatusFilter) => {
    setLoadingManualPayments(true);
    getAdminManualPayments(status)
      .then((res) => setManualPayments(res.items))
      .catch((e) => setError(getFriendlyError(e, 'server')))
      .finally(() => setLoadingManualPayments(false));
  };

  useEffect(() => {
    fetchAdminData();
    fetchPricing();
    fetchManualPayments('pending');
  }, []);

  useEffect(() => {
    fetchManualPayments(manualPaymentsStatusFilter);
  }, [manualPaymentsStatusFilter]);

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
      setOpenPricingDialog(false);
    } catch (e) {
      setError(getFriendlyError(e, 'server'));
    } finally {
      setSavingPricing(false);
    }
  };

  const rows = useMemo<AdminUserProjectsRow[]>(() => data?.items ?? [], [data]);
  const isExpiredProject = (p: AdminProjectRow) => p.entitlement?.status === 'expired';
  const isDraftedProject = (p: AdminProjectRow) =>
    !isExpiredProject(p) && (p.status === 'draft' || p.paymentStatus !== 'paid' || !p.published);

  const tabProjectCounts = useMemo(() => {
    const allProjects = rows.flatMap((u) => u.projects);
    return {
      all: allProjects.length,
      paid: allProjects.filter((p) => p.paymentStatus === 'paid').length,
      drafted: allProjects.filter(isDraftedProject).length,
      expired: allProjects.filter(isExpiredProject).length,
    };
  }, [rows]);

  // Total Revenue & Metrics calculations
  const totalRevenue = useMemo(() => {
    if (data?.totals.totalRevenue !== undefined && data.totals.totalRevenue > 0) {
      return data.totals.totalRevenue;
    }
    return rows.reduce((acc, user) => acc + (user.totalSpent ?? 0), 0);
  }, [data, rows]);

  const totalUsers = useMemo(() => data?.totals.users ?? rows.length, [data, rows]);
  const totalProjects = useMemo(() => data?.totals.projects ?? 0, [data]);
  const paidProjects = useMemo(() => data?.totals.paidProjects ?? 0, [data]);
  const conversionRate = useMemo(() => {
    if (!totalProjects) return 0;
    return Math.round((paidProjects / totalProjects) * 100);
  }, [totalProjects, paidProjects]);

  // Filtered rows with project-level filtering per tab
  const filteredRows = useMemo(() => {
    const matchesTab = (p: AdminProjectRow) => {
      if (userFilter === 'paid') return p.paymentStatus === 'paid';
      if (userFilter === 'drafted') return isDraftedProject(p);
      if (userFilter === 'expired') return isExpiredProject(p);
      return true;
    };

    const q = searchQuery.trim().toLowerCase();

    return rows
      .map((user) => {
        const tabProjects = user.projects.filter(matchesTab);

        if (!q) {
          return {
            ...user,
            projects: tabProjects,
            projectCount: tabProjects.length,
          };
        }

        const userMatches =
          (user.name || '').toLowerCase().includes(q) ||
          (user.email || '').toLowerCase().includes(q) ||
          (user.phone || '').toLowerCase().includes(q);

        const searchedProjects = tabProjects.filter(
          (p) =>
            p.projectName.toLowerCase().includes(q) ||
            p.template.toLowerCase().includes(q) ||
            (p.paymentInfo?.razorpayOrderId || '').toLowerCase().includes(q) ||
            (p.paymentInfo?.razorpayPaymentId || '').toLowerCase().includes(q),
        );

        return {
          ...user,
          projects: userMatches ? tabProjects : searchedProjects,
          projectCount: userMatches ? tabProjects.length : searchedProjects.length,
        };
      })
      .filter((user) => user.projects.length > 0);
  }, [rows, userFilter, searchQuery]);

  const getProjectTypeIcon = (type: string) => {
    if (type === 'business-card') return <CreditCardIcon sx={{ fontSize: 18, color: '#a855f7' }} />;
    if (type === 'mini-site') return <LanguageIcon sx={{ fontSize: 18, color: '#38bdf8' }} />;
    return <LayersIcon sx={{ fontSize: 18, color: '#ec4899' }} />;
  };

  const getProjectTypeGradient = (type: string) => {
    if (type === 'business-card') return 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(99, 102, 241, 0.2))';
    if (type === 'mini-site') return 'linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(2, 132, 199, 0.2))';
    return 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(244, 63, 94, 0.2))';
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
    let parsedConfigData: unknown;
    let parsedData: unknown;
    try {
      parsedConfigData = JSON.parse(editState.configDataText || '{}');
      parsedData = JSON.parse(editState.dataText || '{}');
      setEditJsonError(null);
    } catch {
      setEditJsonError('Please provide valid JSON in both Data JSON and Config JSON fields.');
      return;
    }
    setActionLoadingProjectId(editState.projectId);
    try {
      const response = await adminUpdateProject(editState.projectId, {
        projectName: editState.projectName,
        businessName: editState.businessName,
        title: editState.title,
        type: editState.type,
        template: editState.template,
        businessType: editState.businessType,
        slug: editState.slug,
        status: editState.status,
        paymentStatus: editState.paymentStatus,
        published: editState.published,
        data: parsedData as Record<string, unknown>,
        configData: parsedConfigData as Record<string, unknown>,
      });
      replaceProjectInState(response.project);
      setEditState((prev) => ({ ...prev, open: false }));
    } catch (e) {
      setError(getFriendlyError(e, 'server'));
    } finally {
      setActionLoadingProjectId(null);
    }
  };

  const handleReviewManualPayment = async (
    submission: ManualPaymentSubmissionItem,
    decision: 'approved' | 'rejected',
  ) => {
    const rejectionReason =
      decision === 'rejected'
        ? window.prompt('Enter rejection reason (required):')?.trim() ?? ''
        : undefined;
    if (decision === 'rejected' && !rejectionReason) return;
    setReviewingSubmissionId(submission.id);
    try {
      await reviewAdminManualPayment(submission.id, {
        decision,
        rejectionReason,
      });
      await Promise.all([fetchManualPayments(manualPaymentsStatusFilter), fetchAdminData()]);
    } catch (e) {
      setError(getFriendlyError(e, 'server'));
    } finally {
      setReviewingSubmissionId(null);
    }
  };

  const handleOpenProjectEdit = async (projectId: string) => {
    setActionLoadingProjectId(projectId);
    setEditJsonError(null);
    try {
      const response = await getAdminProject(projectId);
      const project = response.project as unknown as Record<string, unknown>;
      setEditState({
        open: true,
        projectId,
        projectName: String(project.projectName ?? project.businessName ?? project.title ?? ''),
        businessName: String(project.businessName ?? project.projectName ?? ''),
        title: String(project.title ?? project.projectName ?? ''),
        type: (project.type as 'business-card' | 'mini-site' | 'website' | undefined) ?? 'website',
        template: String(project.template ?? project.businessType ?? ''),
        businessType: String(project.businessType ?? project.template ?? ''),
        slug: String(project.slug ?? ''),
        status: (project.status as 'draft' | 'ready' | undefined) ?? 'draft',
        paymentStatus:
          (project.paymentStatus as 'pending' | 'paid' | 'failed' | 'refunded' | undefined) ?? 'pending',
        published: Boolean(project.published),
        dataText: JSON.stringify(project.data ?? {}, null, 2),
        configDataText: JSON.stringify(project.configData ?? {}, null, 2),
      });
    } catch (e) {
      setError(getFriendlyError(e, 'server'));
    } finally {
      setActionLoadingProjectId(null);
    }
  };

  if (loading && !data) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
        <Stack spacing={2} alignItems="center">
          <CircularProgress size={48} sx={{ color: '#4f46e5' }} />
          <Typography variant="body2" color="text.secondary" fontWeight={600}>
            Loading Super Admin Control Panel...
          </Typography>
        </Stack>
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
    <Box sx={{ py: { xs: 4, md: 8 }, bgcolor: 'background.default', minHeight: 'calc(100vh - 72px)', overflowX: 'hidden' }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        {/* HERO HEADER */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          gap={2.5}
          mb={4}
        >
          <Box>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
              <Chip
                icon={<AdminPanelSettingsIcon sx={{ fontSize: 16, color: '#818cf8 !important' }} />}
                label="Super Admin Console"
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  bgcolor: isDark ? 'rgba(99, 102, 241, 0.18)' : 'rgba(99, 102, 241, 0.08)',
                  color: isDark ? '#a5b4fc' : '#4f46e5',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(99, 102, 241, 0.35)' : 'rgba(99, 102, 241, 0.2)',
                  px: 0.5,
                }}
              />
            </Stack>
            <Typography
              variant="h3"
              fontWeight={900}
              sx={{
                letterSpacing: '-0.03em',
                fontSize: { xs: '1.8rem', sm: '2.4rem', md: '2.75rem' },
                lineHeight: 1.15,
                background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 50%, #818cf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Admin Control Center
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5, fontSize: { xs: '0.88rem', sm: '0.98rem' } }}>
              Platform overview of registered users, live projects, entitlements, and checkout pricing controls.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1.5} flexWrap="wrap" gap={1}>
            <Button
              variant="outlined"
              size="medium"
              startIcon={<PriceChangeIcon />}
              onClick={() => setOpenPricingDialog(true)}
              sx={{
                borderRadius: 4,
                fontWeight: 800,
                px: 2.5,
                py: 1.2,
                borderColor: isDark ? 'rgba(168, 85, 247, 0.4)' : 'rgba(168, 85, 247, 0.3)',
                color: isDark ? '#c084fc' : '#9333ea',
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#a855f7',
                  bgcolor: 'rgba(168, 85, 247, 0.08)',
                },
              }}
            >
              Configure Pricing Matrix
            </Button>
            <Button
              variant="contained"
              size="medium"
              startIcon={<RefreshIcon />}
              onClick={fetchAdminData}
              disabled={loading}
              sx={{
                borderRadius: 4,
                fontWeight: 800,
                px: 3,
                py: 1.2,
                background: 'linear-gradient(45deg, #4f46e5, #6366f1)',
                boxShadow: '0 4px 14px rgba(79, 70, 229, 0.35)',
                textTransform: 'none',
                '&:hover': {
                  background: 'linear-gradient(45deg, #4338ca, #4f46e5)',
                },
              }}
            >
              Refresh Data
            </Button>
          </Stack>
        </Stack>

        {/* TOP METRICS & KPI CARDS */}
        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          {/* Card 1: Registered Users */}
          <Grid item xs={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: '20px',
                height: '100%',
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
                border: '1.5px solid',
                borderColor: isDark ? 'rgba(99, 102, 241, 0.25)' : 'rgba(99, 102, 241, 0.15)',
                boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(99, 102, 241, 0.08)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'translateY(-3px)' },
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '12px',
                    bgcolor: 'rgba(99, 102, 241, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#6366f1',
                  }}
                >
                  <PeopleIcon sx={{ fontSize: 22 }} />
                </Box>
                <Chip
                  label="Users"
                  size="small"
                  sx={{ fontWeight: 800, fontSize: '0.68rem', bgcolor: 'rgba(99, 102, 241, 0.12)', color: '#6366f1' }}
                />
              </Stack>
              <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5, fontSize: { xs: '0.75rem', sm: '0.85rem' } }}>
                Total Registered Users
              </Typography>
              <Typography
                variant="h3"
                fontWeight={900}
                sx={{
                  letterSpacing: '-0.03em',
                  fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.5rem' },
                  color: 'text.primary',
                }}
              >
                {totalUsers.toLocaleString('en-IN')}
              </Typography>
            </Paper>
          </Grid>

          {/* Card 2: Total Projects */}
          <Grid item xs={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: '20px',
                height: '100%',
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
                border: '1.5px solid',
                borderColor: isDark ? 'rgba(168, 85, 247, 0.25)' : 'rgba(168, 85, 247, 0.15)',
                boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(168, 85, 247, 0.08)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'translateY(-3px)' },
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '12px',
                    bgcolor: 'rgba(168, 85, 247, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#a855f7',
                  }}
                >
                  <FolderIcon sx={{ fontSize: 22 }} />
                </Box>
                <Chip
                  label="Projects"
                  size="small"
                  sx={{ fontWeight: 800, fontSize: '0.68rem', bgcolor: 'rgba(168, 85, 247, 0.12)', color: '#a855f7' }}
                />
              </Stack>
              <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5, fontSize: { xs: '0.75rem', sm: '0.85rem' } }}>
                Total Projects Created
              </Typography>
              <Typography
                variant="h3"
                fontWeight={900}
                sx={{
                  letterSpacing: '-0.03em',
                  fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.5rem' },
                  color: 'text.primary',
                }}
              >
                {totalProjects.toLocaleString('en-IN')}
              </Typography>
            </Paper>
          </Grid>

          {/* Card 3: Paid & Active Passes */}
          <Grid item xs={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: '20px',
                height: '100%',
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
                border: '1.5px solid',
                borderColor: isDark ? 'rgba(16, 185, 129, 0.3)' : 'rgba(16, 185, 129, 0.2)',
                boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(16, 185, 129, 0.08)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'translateY(-3px)' },
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '12px',
                    bgcolor: 'rgba(16, 185, 129, 0.15)',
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
                  sx={{ fontWeight: 800, fontSize: '0.68rem', bgcolor: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}
                />
              </Stack>
              <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5, fontSize: { xs: '0.75rem', sm: '0.85rem' } }}>
                Paid & Active Entitlements
              </Typography>
              <Typography
                variant="h3"
                fontWeight={900}
                sx={{
                  letterSpacing: '-0.03em',
                  fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.5rem' },
                  color: '#10b981',
                }}
              >
                {paidProjects.toLocaleString('en-IN')}
              </Typography>
            </Paper>
          </Grid>

          {/* Card 4: Total Revenue / Conversion */}
          <Grid item xs={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5, md: 3 },
                borderRadius: '20px',
                height: '100%',
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
                border: '1.5px solid',
                borderColor: isDark ? 'rgba(236, 72, 153, 0.3)' : 'rgba(236, 72, 153, 0.2)',
                boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(236, 72, 153, 0.08)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'translateY(-3px)' },
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '12px',
                    bgcolor: 'rgba(236, 72, 153, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ec4899',
                  }}
                >
                  <PaymentsIcon sx={{ fontSize: 22 }} />
                </Box>
                <Chip
                  label={`${conversionRate}% Ratio`}
                  size="small"
                  sx={{ fontWeight: 800, fontSize: '0.68rem', bgcolor: 'rgba(236, 72, 153, 0.12)', color: '#ec4899' }}
                />
              </Stack>
              <Typography variant="body2" color="text.secondary" fontWeight={700} sx={{ mb: 0.5, fontSize: { xs: '0.75rem', sm: '0.85rem' } }}>
                Total Revenue (INR)
              </Typography>
              <Typography
                variant="h3"
                fontWeight={900}
                sx={{
                  letterSpacing: '-0.03em',
                  fontSize: { xs: '1.6rem', sm: '2.1rem', md: '2.4rem' },
                  color: '#ec4899',
                }}
              >
                ₹{totalRevenue.toLocaleString('en-IN')}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* PRICING MATRIX MODAL DIALOG */}
        <Dialog
          open={openPricingDialog}
          onClose={() => setOpenPricingDialog(false)}
          fullWidth
          maxWidth="md"
          PaperProps={{
            sx: {
              borderRadius: '24px',
              p: { xs: 1, sm: 2 },
              bgcolor: 'background.paper',
            },
          }}
        >
          <DialogTitle sx={{ pb: 1 }}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box sx={{ p: 1, borderRadius: 3, bgcolor: 'rgba(79, 70, 229, 0.15)', color: '#4f46e5', display: 'flex' }}>
                <PriceChangeIcon fontSize="medium" />
              </Box>
              <Box>
                <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '-0.02em' }}>
                  Checkout Pricing Matrix (INR)
                </Typography>
                <Typography variant="body2" color="text.secondary" fontWeight={500}>
                  Update live checkout amounts for each digital format and duration pass.
                </Typography>
              </Box>
            </Stack>
          </DialogTitle>

          <DialogContent sx={{ py: 2 }}>
            {pricing && (
              <Grid container spacing={2.5}>
                {(
                  [
                    { type: 'business-card', title: 'Digital Business Card', icon: <CreditCardIcon sx={{ color: '#a855f7' }} />, color: '#a855f7' },
                    { type: 'mini-site', title: 'Mini Website', icon: <LanguageIcon sx={{ color: '#38bdf8' }} />, color: '#38bdf8' },
                    { type: 'website', title: 'Full Website', icon: <LayersIcon sx={{ color: '#ec4899' }} />, color: '#ec4899' },
                  ] as const
                ).map((cat) => (
                  <Grid item xs={12} md={4} key={cat.type}>
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: '20px',
                        bgcolor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                        border: '1.5px solid',
                        borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                      }}
                    >
                      <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 2.5 }}>
                        <Box sx={{ p: 0.8, borderRadius: 2.5, bgcolor: `${cat.color}20`, display: 'flex' }}>{cat.icon}</Box>
                        <Typography variant="subtitle1" fontWeight={800} sx={{ color: cat.color }}>
                          {cat.title}
                        </Typography>
                      </Stack>

                      <Stack spacing={2}>
                        {([1, 2, 5] as const).map((years) => (
                          <TextField
                            key={`${cat.type}-${years}`}
                            type="number"
                            label={`${years} Year${years > 1 ? 's' : ''} Pass`}
                            value={pricing[cat.type][years]}
                            onChange={(e) => handlePricingCellChange(cat.type, years, e.target.value)}
                            inputProps={{ min: 1 }}
                            fullWidth
                            size="small"
                            InputProps={{
                              startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                              sx: { borderRadius: 3, fontWeight: 700 },
                            }}
                          />
                        ))}
                      </Stack>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            )}
          </DialogContent>

          <DialogActions sx={{ p: 2.5, pt: 1 }}>
            <Button
              onClick={() => setOpenPricingDialog(false)}
              sx={{ borderRadius: 3, fontWeight: 700, textTransform: 'none', px: 2.5 }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              size="medium"
              startIcon={<SaveIcon />}
              onClick={() => void savePricing()}
              disabled={!pricing || savingPricing}
              sx={{
                borderRadius: 3.5,
                fontWeight: 800,
                px: 3.5,
                py: 1.2,
                background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                boxShadow: '0 4px 14px rgba(236, 72, 153, 0.4)',
                textTransform: 'none',
                '&:hover': {
                  background: 'linear-gradient(45deg, #4338ca, #db2777)',
                },
              }}
            >
              {savingPricing ? 'Saving Pricing...' : 'Save Pricing Matrix'}
            </Button>
          </DialogActions>
        </Dialog>

        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            mb: 3,
            borderRadius: '20px',
            bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
            border: '1.5px solid',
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
                Manual QR Payments
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Verify UTR payments and approve deployment requests.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              size="small"
              onClick={() => fetchManualPayments(manualPaymentsStatusFilter)}
              disabled={loadingManualPayments}
              startIcon={<RefreshIcon />}
            >
              Refresh
            </Button>
          </Stack>

          <Tabs
            value={manualPaymentsStatusFilter}
            onChange={(_, value) =>
              setManualPaymentsStatusFilter(value as 'pending' | 'approved' | 'rejected')
            }
            sx={{ mb: 2 }}
          >
            <Tab label="Pending" value="pending" />
            <Tab label="Approved" value="approved" />
            <Tab label="Rejected" value="rejected" />
          </Tabs>

          {loadingManualPayments ? (
            <Stack direction="row" spacing={1} alignItems="center">
              <CircularProgress size={18} />
              <Typography variant="body2">Loading manual payment submissions...</Typography>
            </Stack>
          ) : manualPayments.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No manual payment submissions in this status.
            </Typography>
          ) : (
            <Stack spacing={1.5}>
              {manualPayments.map((submission) => (
                <Paper
                  key={submission.id}
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    border: '1px solid',
                    borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                    bgcolor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.01)',
                  }}
                >
                  <Stack
                    direction={{ xs: 'column', md: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ md: 'center' }}
                    gap={1.5}
                  >
                    <Box>
                      <Typography variant="subtitle2" fontWeight={800}>
                        {submission.project?.projectName ?? 'Project'} • INR {submission.amountInr} •{' '}
                        {submission.durationYears} Year
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                        User: {submission.user?.email ?? submission.user?.phone ?? submission.user?.firebaseUid ?? 'N/A'}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                        UTR: {submission.utr} • Submitted: {formatDate(submission.createdAt)}
                      </Typography>
                      <Button
                        size="small"
                        onClick={() =>
                          setScreenshotPreview({
                            open: true,
                            src: submission.screenshotUrl,
                            title: `${submission.project?.projectName ?? 'Project'} payment screenshot`,
                          })
                        }
                        sx={{ mt: 0.5, p: 0, minWidth: 0 }}
                      >
                        View Screenshot
                      </Button>
                    </Box>
                    {submission.status === 'pending' ? (
                      <Stack direction="row" spacing={1}>
                        <Button
                          size="small"
                          color="success"
                          variant="contained"
                          disabled={reviewingSubmissionId === submission.id}
                          onClick={() => void handleReviewManualPayment(submission, 'approved')}
                        >
                          Approve & Deploy
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          variant="outlined"
                          disabled={reviewingSubmissionId === submission.id}
                          onClick={() => void handleReviewManualPayment(submission, 'rejected')}
                        >
                          Reject
                        </Button>
                      </Stack>
                    ) : (
                      <Chip
                        size="small"
                        label={submission.status.toUpperCase()}
                        color={submission.status === 'approved' ? 'success' : 'error'}
                      />
                    )}
                  </Stack>
                </Paper>
              ))}
            </Stack>
          )}
        </Paper>

        {/* SEARCH & USER FILTER TABS */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            mb: 3,
            borderRadius: '20px',
            bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
            border: '1.5px solid',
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
              <Tab
                label={`All (${tabProjectCounts.all})`}
                value="all"
                sx={{ fontWeight: 800, textTransform: 'none' }}
              />
              <Tab
                label={`Paid (${tabProjectCounts.paid})`}
                value="paid"
                sx={{ fontWeight: 800, textTransform: 'none' }}
              />
              <Tab
                label={`Drafted (${tabProjectCounts.drafted})`}
                value="drafted"
                sx={{ fontWeight: 800, textTransform: 'none' }}
              />
              <Tab
                label={`Expired (${tabProjectCounts.expired})`}
                value="expired"
                sx={{ fontWeight: 800, textTransform: 'none' }}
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
                    <SearchIcon fontSize="small" sx={{ color: '#4f46e5' }} />
                  </InputAdornment>
                ),
                sx: {
                  borderRadius: 4,
                  width: { xs: '100%', md: 300 },
                  bgcolor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                  fontSize: '0.9rem',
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
                  borderRadius: '24px !important',
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1.5px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                  overflow: 'hidden',
                  boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.04)',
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
                          width: 48,
                          height: 48,
                          background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
                          fontWeight: 800,
                          fontSize: '1.2rem',
                          boxShadow: '0 4px 14px rgba(79, 70, 229, 0.3)',
                        }}
                      >
                        {initial}
                      </Avatar>
                      <Box>
                        <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.01em', fontSize: { xs: '1rem', sm: '1.15rem' } }}>
                          {userIdentifier}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                          {user.email || 'No email'} • {user.phone || 'No phone'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.3 }}>
                          Joined: {formatDate(user.createdAt)} • Last Login: {formatDate(user.lastLoginAt)}
                        </Typography>
                      </Box>
                    </Stack>

                    {/* Right Summary Chips */}
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" gap={0.5}>
                      <Chip
                        size="small"
                        label={`${user.projectCount} projects`}
                        sx={{ fontWeight: 800, bgcolor: 'rgba(99, 102, 241, 0.15)', color: '#818cf8', borderRadius: 2 }}
                      />
                      <Chip
                        size="small"
                        label={`Paid: ${user.paymentSummary.paid}`}
                        sx={{ fontWeight: 800, bgcolor: 'rgba(16, 185, 129, 0.15)', color: '#10b981', borderRadius: 2 }}
                      />
                      <Chip
                        size="small"
                        label={`Spent: ₹${(user.totalSpent ?? 0).toLocaleString('en-IN')}`}
                        sx={{ fontWeight: 800, bgcolor: 'rgba(168, 85, 247, 0.15)', color: '#a855f7', borderRadius: 2 }}
                      />
                      {user.paymentSummary.pending > 0 && (
                        <Chip
                          size="small"
                          label={`Pending: ${user.paymentSummary.pending}`}
                          sx={{ fontWeight: 800, bgcolor: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b', borderRadius: 2 }}
                        />
                      )}
                    </Stack>
                  </Stack>
                </AccordionSummary>

                <AccordionDetails sx={{ px: { xs: 2, sm: 3 }, pb: 3, pt: 1 }}>
                  <Divider sx={{ mb: 2, opacity: 0.5 }} />
                  <Typography variant="caption" fontWeight={800} color="text.secondary" sx={{ mb: 2, display: 'block', letterSpacing: '0.05em' }}>
                    PROJECTS & ORDER ENTITLEMENTS
                  </Typography>

                  <Stack spacing={2}>
                    {user.projects.map((p) => {
                      const pChip = paymentChipStyle(p.paymentStatus);
                      const formatBg = getProjectTypeGradient(p.type);

                      return (
                        <Paper
                          key={p.id}
                          elevation={0}
                          sx={{
                            p: { xs: 2, sm: 2.5 },
                            borderRadius: '16px',
                            bgcolor: isDark ? 'rgba(0, 0, 0, 0.25)' : 'rgba(0, 0, 0, 0.02)',
                            border: '1px solid',
                            borderColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)',
                          }}
                        >
                          <Stack
                            direction={{ xs: 'column', md: 'row' }}
                            justifyContent="space-between"
                            alignItems={{ md: 'center' }}
                            gap={2}
                          >
                            {/* Project Format & Name */}
                            <Stack direction="row" spacing={2} alignItems="center">
                              <Box
                                sx={{
                                  width: 44,
                                  height: 44,
                                  borderRadius: '12px',
                                  background: formatBg,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                {getProjectTypeIcon(p.type)}
                              </Box>
                              <Box>
                                <Typography variant="subtitle1" fontWeight={800} sx={{ letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                                  {p.projectName}
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.4 }}>
                                  Format: <strong style={{ textTransform: 'capitalize' }}>{p.type.replace('-', ' ')}</strong> • Template: <strong>{p.template}</strong>
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                                  Created: {formatDate(p.createdAt)} • Updated: {formatDate(p.updatedAt)}
                                </Typography>
                              </Box>
                            </Stack>

                            {/* Status Chips & Actions */}
                            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" gap={1}>
                              <Chip
                                size="small"
                                label={p.status.toUpperCase()}
                                sx={{
                                  fontWeight: 800,
                                  fontSize: '0.68rem',
                                  bgcolor: p.status === 'ready' ? 'rgba(99, 102, 241, 0.15)' : 'rgba(148, 163, 184, 0.15)',
                                  color: p.status === 'ready' ? '#818cf8' : '#94a3b8',
                                  borderRadius: 2,
                                }}
                              />
                              <Chip
                                size="small"
                                label={pChip.label}
                                sx={{
                                  fontWeight: 800,
                                  fontSize: '0.68rem',
                                  bgcolor: pChip.bgcolor,
                                  color: pChip.color,
                                  border: '1px solid',
                                  borderColor: pChip.borderColor,
                                  borderRadius: 2,
                                }}
                              />
                              <Button
                                size="small"
                                variant="contained"
                                component={RouterLink}
                                to={p.liveUrl || `/preview/${p.type}/${p.id}`}
                                target="_blank"
                                rel="noreferrer"
                                startIcon={<VisibilityIcon />}
                                sx={{
                                  borderRadius: 3,
                                  fontWeight: 800,
                                  fontSize: '0.78rem',
                                  px: 2,
                                  background: 'linear-gradient(45deg, #4f46e5, #8b5cf6)',
                                  color: '#ffffff',
                                  boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                                  textTransform: 'none',
                                  '&:hover': {
                                    background: 'linear-gradient(45deg, #4338ca, #7c3aed)',
                                  },
                                }}
                              >
                                View Site
                              </Button>
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<EditIcon />}
                                disabled={actionLoadingProjectId === p.id}
                                onClick={() => void handleOpenProjectEdit(p.id)}
                                sx={{ borderRadius: 3, fontWeight: 700, fontSize: '0.78rem', textTransform: 'none' }}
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
                                  sx={{ borderRadius: 3, fontWeight: 700, fontSize: '0.78rem', textTransform: 'none' }}
                                >
                                  Unpublish
                                </Button>
                              )}
                            </Stack>
                          </Stack>

                          {/* Order Metadata Ribbon */}
                          <Stack direction="row" spacing={1} flexWrap="wrap" gap={0.8} sx={{ mt: 1.5 }}>
                            <Chip
                              size="small"
                              label={`Validity: ${p.entitlement?.status ?? 'unpaid'}${
                                p.entitlement?.daysLeft ? ` • ${p.entitlement.daysLeft} days left` : ''
                              }`}
                              sx={{
                                fontWeight: 700,
                                fontSize: '0.72rem',
                                bgcolor:
                                  p.entitlement?.status === 'active'
                                    ? 'rgba(16, 185, 129, 0.12)'
                                    : p.entitlement?.status === 'expired'
                                    ? 'rgba(245, 158, 11, 0.12)'
                                    : 'rgba(148, 163, 184, 0.12)',
                                color:
                                  p.entitlement?.status === 'active'
                                    ? '#10b981'
                                    : p.entitlement?.status === 'expired'
                                    ? '#f59e0b'
                                    : '#94a3b8',
                                borderRadius: 2,
                              }}
                            />
                            <Chip
                              size="small"
                              label={`Amount: ₹${(p.paymentInfo?.amount ?? 0).toLocaleString('en-IN')} ${
                                p.paymentInfo?.currency ?? 'INR'
                              }`}
                              sx={{ fontWeight: 700, fontSize: '0.72rem', borderRadius: 2 }}
                            />
                            {p.paymentInfo?.razorpayOrderId && (
                              <Chip
                                size="small"
                                label={`Order: ${p.paymentInfo.razorpayOrderId}`}
                                sx={{ fontWeight: 700, fontSize: '0.72rem', borderRadius: 2 }}
                              />
                            )}
                            {p.paymentInfo?.razorpayPaymentId && (
                              <Chip
                                size="small"
                                label={`Payment: ${p.paymentInfo.razorpayPaymentId}`}
                                sx={{ fontWeight: 700, fontSize: '0.72rem', borderRadius: 2 }}
                              />
                            )}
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

        {/* EDIT PROJECT DIALOG */}
        <Dialog
          open={screenshotPreview.open}
          onClose={() =>
            setScreenshotPreview((prev) => ({ ...prev, open: false }))
          }
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { borderRadius: '20px' } }}
        >
          <DialogTitle sx={{ fontWeight: 800 }}>{screenshotPreview.title}</DialogTitle>
          <DialogContent>
            {screenshotPreview.src.startsWith('data:image/') ? (
              <Box
                component="img"
                src={screenshotPreview.src}
                alt={screenshotPreview.title}
                sx={{ width: '100%', borderRadius: 2, display: 'block' }}
              />
            ) : (
              <Alert severity="info">
                This screenshot is stored as URL.{' '}
                <Button
                  href={screenshotPreview.src}
                  target="_blank"
                  rel="noreferrer"
                  size="small"
                  sx={{ ml: 1 }}
                >
                  Open in new tab
                </Button>
              </Alert>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button
              onClick={() =>
                setScreenshotPreview((prev) => ({ ...prev, open: false }))
              }
              sx={{ fontWeight: 700 }}
            >
              Close
            </Button>
          </DialogActions>
        </Dialog>

        <Dialog
          open={editState.open}
          onClose={() => setEditState((prev) => ({ ...prev, open: false }))}
          fullWidth
          maxWidth="md"
          PaperProps={{
            sx: { borderRadius: '24px', p: 1 },
          }}
        >
          <DialogTitle sx={{ fontWeight: 900, pb: 1 }}>Edit Project Settings (Admin)</DialogTitle>
          <DialogContent>
            <Stack spacing={2.5} sx={{ mt: 1 }}>
              {editJsonError ? <Alert severity="error">{editJsonError}</Alert> : null}
              <TextField
                label="Project Name"
                value={editState.projectName}
                onChange={(e) => setEditState((prev) => ({ ...prev, projectName: e.target.value }))}
                fullWidth
                InputProps={{ sx: { borderRadius: 3 } }}
              />
              <TextField
                label="Business Name"
                value={editState.businessName}
                onChange={(e) => setEditState((prev) => ({ ...prev, businessName: e.target.value }))}
                fullWidth
                InputProps={{ sx: { borderRadius: 3 } }}
              />
              <TextField
                label="Title"
                value={editState.title}
                onChange={(e) => setEditState((prev) => ({ ...prev, title: e.target.value }))}
                fullWidth
                InputProps={{ sx: { borderRadius: 3 } }}
              />
              <TextField
                select
                label="Project Type"
                value={editState.type}
                onChange={(e) =>
                  setEditState((prev) => ({
                    ...prev,
                    type: e.target.value as 'business-card' | 'mini-site' | 'website',
                  }))
                }
                InputProps={{ sx: { borderRadius: 3 } }}
              >
                <MenuItem value="business-card">business-card</MenuItem>
                <MenuItem value="mini-site">mini-site</MenuItem>
                <MenuItem value="website">website</MenuItem>
              </TextField>
              <TextField
                label="Template"
                value={editState.template}
                onChange={(e) => setEditState((prev) => ({ ...prev, template: e.target.value }))}
                fullWidth
                InputProps={{ sx: { borderRadius: 3 } }}
              />
              <TextField
                label="Business Type"
                value={editState.businessType}
                onChange={(e) => setEditState((prev) => ({ ...prev, businessType: e.target.value }))}
                fullWidth
                InputProps={{ sx: { borderRadius: 3 } }}
              />
              <TextField
                label="Slug"
                value={editState.slug}
                onChange={(e) => setEditState((prev) => ({ ...prev, slug: e.target.value }))}
                helperText="Leave empty to remove slug. Unique slugs are auto-generated if needed."
                fullWidth
                InputProps={{ sx: { borderRadius: 3 } }}
              />
              <TextField
                select
                label="Status"
                value={editState.status}
                onChange={(e) =>
                  setEditState((prev) => ({ ...prev, status: e.target.value as 'draft' | 'ready' }))
                }
                InputProps={{ sx: { borderRadius: 3 } }}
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
                InputProps={{ sx: { borderRadius: 3 } }}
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
                InputProps={{ sx: { borderRadius: 3 } }}
              >
                <MenuItem value="true">true</MenuItem>
                <MenuItem value="false">false</MenuItem>
              </TextField>
              <TextField
                label="Data JSON (full project content)"
                value={editState.dataText}
                onChange={(e) => setEditState((prev) => ({ ...prev, dataText: e.target.value }))}
                fullWidth
                multiline
                minRows={8}
                InputProps={{ sx: { borderRadius: 3, fontFamily: 'monospace' } }}
              />
              <TextField
                label="Config JSON (builder config)"
                value={editState.configDataText}
                onChange={(e) => setEditState((prev) => ({ ...prev, configDataText: e.target.value }))}
                fullWidth
                multiline
                minRows={8}
                InputProps={{ sx: { borderRadius: 3, fontFamily: 'monospace' } }}
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2.5, pt: 0 }}>
            <Button
              onClick={() => setEditState((prev) => ({ ...prev, open: false }))}
              sx={{ borderRadius: 3, fontWeight: 700, textTransform: 'none' }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={() => void handleSaveProjectEdit()}
              disabled={actionLoadingProjectId === editState.projectId}
              sx={{
                borderRadius: 3,
                fontWeight: 800,
                px: 3,
                background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                textTransform: 'none',
              }}
            >
              Save Changes
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
}
