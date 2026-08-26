import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import StarIcon from '@mui/icons-material/Star';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import LaunchIcon from '@mui/icons-material/Launch';
import VerifiedIcon from '@mui/icons-material/Verified';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PaymentIcon from '@mui/icons-material/Payment';
import {
  createCheckoutOrder,
  getCheckoutQuote,
  getManualPaymentConfig,
  submitManualPayment,
  verifyClientPayment,
} from '@/services/api/billingApi';
import { ActionableErrorAlert } from '@/components/common/ActionableErrorAlert';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';
import { pollUntilEntitlementActive } from '@/utils/pollEntitlement';

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (response: unknown) => void) => void;
}

interface RazorpayWindow extends Window {
  Razorpay: new (options: Record<string, unknown>) => RazorpayInstance;
}

const BUILTIN_UPI_ID = 'ps8494248@okhdfcbank';
const BUILTIN_UPI_PAYEE_NAME = 'Prabhjot Singh';

function getBuiltInQrImageUrl(amountInr: number | null): string {
  const upiUrl = `upi://pay?pa=${encodeURIComponent(BUILTIN_UPI_ID)}&pn=${encodeURIComponent(
    BUILTIN_UPI_PAYEE_NAME,
  )}${amountInr ? `&am=${amountInr}&cu=INR` : '&cu=INR'}`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=640x640&data=${encodeURIComponent(
    upiUrl,
  )}`;
}

async function loadRazorpayScript() {
  if ((window as unknown as RazorpayWindow).Razorpay) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Razorpay checkout'));
    document.body.appendChild(script);
  });
}

export function PaymentDialog({
  open,
  projectId,
  businessName,
  liveSlug,
  onClose,
  onPaid,
  onManualSubmitted,
}: {
  open: boolean;
  projectId: string;
  businessName: string;
  liveSlug?: string;
  onClose: () => void;
  onPaid: () => Promise<void> | void;
  onManualSubmitted?: () => Promise<void> | void;
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [durationYears, setDurationYears] = useState<1 | 2 | 5>(1);
  const [phase, setPhase] = useState<'idle' | 'checkout' | 'activating' | 'success'>('idle');
  const [friendlyError, setFriendlyError] = useState<FriendlyError | null>(null);
  const [amountInr, setAmountInr] = useState<number | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'manual'>('razorpay');
  const [manualConfig, setManualConfig] = useState<{ enabled: boolean; upiId: string; qrImageUrl: string } | null>(null);
  const [manualConfigLoading, setManualConfigLoading] = useState(false);
  const [manualSubmitting, setManualSubmitting] = useState(false);
  const [manualUtr, setManualUtr] = useState('');
  const [manualScreenshotUrl, setManualScreenshotUrl] = useState('');
  const [screenshotFileName, setScreenshotFileName] = useState('');
  const [manualSubmitted, setManualSubmitted] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);

  const plans = [
    {
      years: 1 as const,
      label: '1 Year',
      subtext: 'Standard Access',
      badge: null,
    },
    {
      years: 2 as const,
      label: '2 Years',
      subtext: 'Popular Choice',
      badge: 'MOST POPULAR',
    },
    {
      years: 5 as const,
      label: '5 Years',
      subtext: 'Maximum Value',
      badge: 'BEST VALUE',
    },
  ];

  const planLabel = useMemo(() => {
    if (amountInr == null) return `INR -- / ${durationYears} ${durationYears === 1 ? 'Year' : 'Years'}`;
    return `INR ${amountInr} / ${durationYears} ${durationYears === 1 ? 'Year' : 'Years'}`;
  }, [amountInr, durationYears]);

  const resolvedManualUpiId = manualConfig?.upiId?.trim() || BUILTIN_UPI_ID;
  const resolvedManualQrImageUrl =
    manualConfig?.qrImageUrl?.trim() || getBuiltInQrImageUrl(amountInr);

  const upiDeepLink = useMemo(() => {
    const amtParam = amountInr ? `&am=${amountInr}` : '';
    return `upi://pay?pa=${encodeURIComponent(resolvedManualUpiId)}&pn=${encodeURIComponent(
      BUILTIN_UPI_PAYEE_NAME,
    )}${amtParam}&cu=INR&tn=${encodeURIComponent(`Publish Site - ${businessName || 'Project'}`)}`;
  }, [resolvedManualUpiId, amountInr, businessName]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setQuoteLoading(true);
    void (async () => {
      try {
        const quote = await getCheckoutQuote(projectId, durationYears);
        if (!cancelled) setAmountInr(Math.round(quote.amount / 100));
      } catch {
        if (!cancelled) setAmountInr(null);
      } finally {
        if (!cancelled) setQuoteLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, projectId, durationYears]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setManualConfigLoading(true);
    void (async () => {
      try {
        const config = await getManualPaymentConfig();
        if (!cancelled) setManualConfig(config);
      } catch {
        if (!cancelled) setManualConfig(null);
      } finally {
        if (!cancelled) setManualConfigLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open]);

  const fileToDataUrl = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ''));
      reader.onerror = () => reject(new Error('Failed to read screenshot.'));
      reader.readAsDataURL(file);
    });

  const handleCopyUpi = () => {
    void navigator.clipboard.writeText(resolvedManualUpiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const completeAfterPayment = async (payload: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }) => {
    setPhase('activating');
    setFriendlyError(null);
    try {
      await verifyClientPayment(payload);
      await pollUntilEntitlementActive(projectId);
      await onPaid();
      setPhase('success');
      setTimeout(() => onClose(), 800);
    } catch (e) {
      setPhase('idle');
      setFriendlyError(getFriendlyError(e, 'payment'));
    }
  };

  const startCheckout = async () => {
    setFriendlyError(null);
    setPhase('checkout');
    try {
      await loadRazorpayScript();
      const order = await createCheckoutOrder(projectId, durationYears);
      setAmountInr(Math.round(order.razorpay.amount / 100));
      const RazorpayCtor = (window as unknown as RazorpayWindow).Razorpay;
      const razorpay = new RazorpayCtor({
        key: order.razorpay.keyId,
        amount: order.razorpay.amount,
        currency: order.razorpay.currency,
        name: 'Prabhjot Local Site Generator',
        description: `Source access: ${businessName}`,
        order_id: order.razorpay.orderId,
        handler: async (response: Record<string, string>) => {
          await completeAfterPayment({
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          });
        },
        modal: {
          ondismiss: () => {
            setPhase('idle');
            setFriendlyError({
              category: 'payment',
              title: 'Payment cancelled',
              message: 'You closed checkout before paying. Tap “Try payment again” when ready.',
              canRetry: true,
              retryLabel: 'Try payment again',
            });
          },
        },
        theme: { color: '#4f46e5' },
      });

      razorpay.on('payment.failed', (resp: unknown) => {
        const r = resp as { error?: { description?: string } };
        setPhase('idle');
        setFriendlyError({
          category: 'payment',
          title: 'Payment failed',
          message:
            r?.error?.description ??
            'Your bank or UPI declined the payment. No charge was completed — try again.',
          canRetry: true,
          retryLabel: 'Try payment again',
        });
      });

      razorpay.open();
      setPhase('idle');
    } catch (e) {
      setPhase('idle');
      setFriendlyError(getFriendlyError(e, 'payment'));
    }
  };

  const submitManualForVerification = async () => {
    setFriendlyError(null);
    setManualSubmitted(false);
    if (manualConfig && !manualConfig.enabled) {
      setFriendlyError({
        category: 'payment',
        title: 'Manual payments unavailable',
        message: 'Manual QR payment is not enabled right now. Please use Razorpay.',
        canRetry: false,
      });
      return;
    }
    if (!manualScreenshotUrl) {
      setFriendlyError({
        category: 'payment',
        title: 'Missing payment proof',
        message: 'Please upload payment screenshot before submitting.',
        canRetry: false,
      });
      return;
    }
    setManualSubmitting(true);
    try {
      await submitManualPayment({
        projectId,
        durationYears,
        utr: manualUtr.trim() || undefined,
        screenshotUrl: manualScreenshotUrl,
      });
      setManualSubmitted(true);
      await onManualSubmitted?.();
      setTimeout(() => onClose(), 1200);
    } catch (e) {
      setFriendlyError(getFriendlyError(e, 'payment'));
    } finally {
      setManualSubmitting(false);
    }
  };

  const busy = phase === 'checkout' || phase === 'activating' || manualSubmitting;

  const features = [
    'Instant Live Public URL & Custom Domain Hosting',
    'High-Resolution Dynamic QR Code & VCard',
    'Full SEO Optimization & Fast Global CDN Deployment',
    'Lifetime Site Admin & Source Access Rights',
  ];

  const upiApps = [
    { name: 'Google Pay', color: '#4285F4' },
    { name: 'PhonePe', color: '#5f259f' },
    { name: 'Paytm', color: '#00baf2' },
    { name: 'BHIM UPI', color: '#ff6600' },
  ];

  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: { xs: 4, sm: 5 },
          bgcolor: isDark ? '#0a0e1a' : '#ffffff',
          backgroundImage: isDark
            ? 'radial-gradient(circle at 80% 0%, rgba(99, 102, 241, 0.15), transparent 50%), radial-gradient(circle at 10% 90%, rgba(168, 85, 247, 0.1), transparent 40%)'
            : 'radial-gradient(circle at 80% 0%, rgba(79, 70, 229, 0.06), transparent 50%), radial-gradient(circle at 10% 90%, rgba(168, 85, 247, 0.04), transparent 40%)',
          border: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
          boxShadow: isDark
            ? '0 25px 50px -12px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.05)'
            : '0 25px 50px -12px rgba(0,0,0,0.18)',
          overflow: 'hidden',
        },
      }}
    >
      {/* Header Bar */}
      <DialogTitle
        sx={{
          m: 0,
          p: { xs: 2.5, sm: 3 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
          bgcolor: isDark ? 'rgba(15, 23, 42, 0.6)' : 'rgba(248, 250, 252, 0.8)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 6px 18px rgba(79, 70, 229, 0.4)',
            }}
          >
            <FlashOnIcon />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Publish & Unlock Website
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mt: 0.25 }}>
              Project: <Box component="span" sx={{ fontWeight: 700, color: 'primary.main' }}>{businessName || 'Business Website'}</Box>
            </Typography>
          </Box>
        </Stack>

        {!busy && (
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              color: 'text.secondary',
              bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
              '&:hover': { bgcolor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
        <Stack spacing={3}>
          {liveSlug && (
            <Paper
              elevation={0}
              sx={{
                p: 2,
                borderRadius: 3,
                border: '1px solid',
                borderColor: isDark ? 'rgba(79, 70, 229, 0.35)' : 'rgba(79, 70, 229, 0.2)',
                bgcolor: isDark ? 'rgba(79, 70, 229, 0.1)' : 'rgba(79, 70, 229, 0.04)',
              }}
            >
              <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Your site will go live at
              </Typography>
              <Typography
                variant="body2"
                fontWeight={700}
                sx={{ mt: 0.75, fontFamily: 'Consolas, Monaco, monospace', wordBreak: 'break-all' }}
              >
                {`${window.location.origin}/site/${liveSlug}`}
              </Typography>
            </Paper>
          )}

          {/* Payment Method Selector Cards */}
          <Box>
            <Typography
              variant="caption"
              fontWeight={700}
              sx={{ mb: 1.2, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}
            >
              Choose Payment Method
            </Typography>
            <Grid container spacing={1.5}>
              <Grid item xs={6}>
                <Paper
                  onClick={() => !busy && setPaymentMethod('razorpay')}
                  elevation={0}
                  sx={{
                    p: 1.75,
                    borderRadius: 3,
                    cursor: busy ? 'default' : 'pointer',
                    border: '2px solid',
                    borderColor:
                      paymentMethod === 'razorpay'
                        ? '#4f46e5'
                        : isDark
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(0,0,0,0.08)',
                    bgcolor:
                      paymentMethod === 'razorpay'
                        ? isDark
                          ? 'rgba(79, 70, 229, 0.14)'
                          : 'rgba(79, 70, 229, 0.05)'
                        : isDark
                        ? 'rgba(255,255,255,0.02)'
                        : '#f8fafc',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: paymentMethod === 'razorpay' ? '0 4px 16px rgba(79,70,229,0.2)' : 'none',
                    '&:hover': !busy && paymentMethod !== 'razorpay' ? { transform: 'translateY(-2px)' } : {},
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <PaymentIcon sx={{ fontSize: 20, color: paymentMethod === 'razorpay' ? 'primary.main' : 'text.secondary' }} />
                    <Typography variant="subtitle2" fontWeight={800} color={paymentMethod === 'razorpay' ? 'primary.main' : 'text.primary'}>
                      Razorpay
                    </Typography>
                    <Chip label="FAST" size="small" sx={{ height: 16, fontSize: '0.6rem', fontWeight: 800, bgcolor: '#10b981', color: '#fff', ml: 'auto' }} />
                  </Stack>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.72rem', lineHeight: 1.3 }}>
                    Instant activation via UPI, Cards & Netbanking
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={6}>
                <Paper
                  onClick={() => !busy && setPaymentMethod('manual')}
                  elevation={0}
                  sx={{
                    p: 1.75,
                    borderRadius: 3,
                    cursor: busy ? 'default' : 'pointer',
                    border: '2px solid',
                    borderColor:
                      paymentMethod === 'manual'
                        ? '#10b981'
                        : isDark
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(0,0,0,0.08)',
                    bgcolor:
                      paymentMethod === 'manual'
                        ? isDark
                          ? 'rgba(16, 185, 129, 0.14)'
                          : 'rgba(16, 185, 129, 0.05)'
                        : isDark
                        ? 'rgba(255,255,255,0.02)'
                        : '#f8fafc',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: paymentMethod === 'manual' ? '0 4px 16px rgba(16,185,129,0.2)' : 'none',
                    '&:hover': !busy && paymentMethod !== 'manual' ? { transform: 'translateY(-2px)' } : {},
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <QrCode2Icon sx={{ fontSize: 20, color: paymentMethod === 'manual' ? 'success.main' : 'text.secondary' }} />
                    <Typography variant="subtitle2" fontWeight={800} color={paymentMethod === 'manual' ? 'success.main' : 'text.primary'}>
                      UPI QR Code
                    </Typography>
                  </Stack>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontSize: '0.72rem', lineHeight: 1.3 }}>
                    Scan QR / Pay via UPI & upload proof
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>

          {/* Plan Duration Selector Cards */}
          <Box>
            <Typography variant="caption" fontWeight={700} sx={{ mb: 1.2, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
              Select Plan Duration
            </Typography>

            <Grid container spacing={1.5}>
              {plans.map((p) => {
                const isSelected = durationYears === p.years;
                return (
                  <Grid item xs={4} key={p.years}>
                    <Paper
                      onClick={() => !busy && setDurationYears(p.years)}
                      elevation={0}
                      sx={{
                        p: 1.75,
                        borderRadius: 3,
                        textAlign: 'center',
                        cursor: busy ? 'default' : 'pointer',
                        position: 'relative',
                        border: '2px solid',
                        borderColor: isSelected
                          ? '#4f46e5'
                          : isDark
                          ? 'rgba(255,255,255,0.08)'
                          : 'rgba(0,0,0,0.08)',
                        bgcolor: isSelected
                          ? isDark
                            ? 'rgba(79,70,229,0.15)'
                            : 'rgba(79,70,229,0.06)'
                          : isDark
                          ? 'rgba(255,255,255,0.02)'
                          : '#f8fafc',
                        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: isSelected
                          ? '0 4px 16px rgba(79,70,229,0.25)'
                          : 'none',
                        '&:hover': !busy && !isSelected
                          ? {
                              borderColor: isDark ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.2)',
                              transform: 'translateY(-2px)',
                            }
                          : {},
                      }}
                    >
                      {p.badge && (
                        <Chip
                          label={p.badge}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: -10,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            height: 18,
                            fontSize: '0.58rem',
                            fontWeight: 800,
                            bgcolor: p.badge === 'BEST VALUE' ? '#ec4899' : '#4f46e5',
                            color: '#ffffff',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                          }}
                        />
                      )}

                      <Typography
                        variant="h6"
                        fontWeight={800}
                        sx={{
                          mt: p.badge ? 0.5 : 0,
                          fontSize: '1rem',
                          color: isSelected ? 'primary.main' : 'text.primary',
                        }}
                      >
                        {p.label}
                      </Typography>

                      <Typography
                        variant="caption"
                        sx={{
                          display: 'block',
                          fontSize: '0.68rem',
                          color: isSelected ? 'primary.main' : 'text.secondary',
                          fontWeight: 600,
                        }}
                      >
                        {p.subtext}
                      </Typography>
                    </Paper>
                  </Grid>
                );
              })}
            </Grid>
          </Box>

          {/* UPI QR Payment Block (Redesigned Manual Payment UX) */}
          {paymentMethod === 'manual' && (
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: 3.5,
                bgcolor: isDark ? 'rgba(15, 23, 42, 0.7)' : '#f0fdf4',
                border: '1px solid',
                borderColor: isDark ? 'rgba(16, 185, 129, 0.3)' : 'rgba(16, 185, 129, 0.25)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {manualConfigLoading ? (
                <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="center" sx={{ py: 4 }}>
                  <CircularProgress size={22} color="success" />
                  <Typography variant="body2" fontWeight={600}>Loading payment QR details...</Typography>
                </Stack>
              ) : manualConfig?.enabled || !manualConfig ? (
                <Stack spacing={2.5}>
                  {/* Step 1 Header */}
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                      <Chip
                        label="STEP 1"
                        size="small"
                        sx={{ height: 20, fontSize: '0.65rem', fontWeight: 800, bgcolor: '#10b981', color: '#fff' }}
                      />
                      <Typography variant="subtitle2" fontWeight={800} color="text.primary">
                        Scan QR or Pay via Merchant UPI ID
                      </Typography>
                    </Stack>
                    <Typography variant="caption" color="text.secondary">
                      Scan using any UPI App (GPay, PhonePe, Paytm) or copy merchant details below.
                    </Typography>
                  </Box>

                  <Grid container spacing={2} alignItems="stretch">
                    {/* QR Code Column */}
                    <Grid item xs={12} sm={5}>
                      <Box
                        sx={{
                          p: 1.5,
                          borderRadius: 3,
                          bgcolor: '#ffffff',
                          border: '1px solid rgba(0,0,0,0.1)',
                          boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                          textAlign: 'center',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          height: '100%',
                        }}
                      >
                        {resolvedManualQrImageUrl ? (
                          <Box
                            component="img"
                            src={resolvedManualQrImageUrl}
                            alt="Scan UPI QR Code"
                            sx={{ width: '100%', maxWidth: 170, height: 'auto', borderRadius: 1.5, display: 'block' }}
                          />
                        ) : null}
                        <Box sx={{ mt: 1 }}>
                          <Chip
                            label={amountInr ? `Pay Exact: ₹${amountInr}` : 'Scan to Pay'}
                            size="small"
                            color="success"
                            sx={{ fontWeight: 800, fontSize: '0.72rem', height: 22 }}
                          />
                        </Box>
                      </Box>
                    </Grid>

                    {/* Merchant Info & Copy Column */}
                    <Grid item xs={12} sm={7}>
                      <Stack spacing={1.5} justifyContent="center" sx={{ height: '100%' }}>
                        {/* Merchant Details Box */}
                        <Box
                          sx={{
                            p: 1.5,
                            borderRadius: 2.5,
                            bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
                            border: '1px solid',
                            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                          }}
                        >
                          <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.65rem' }}>
                            Merchant / Payee Name
                          </Typography>
                          <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mt: 0.25, mb: 1 }}>
                            <Typography variant="body2" fontWeight={800} color="text.primary">
                              {BUILTIN_UPI_PAYEE_NAME}
                            </Typography>
                            <Tooltip title="Verified Business Merchant">
                              <VerifiedIcon sx={{ fontSize: 16, color: '#10b981' }} />
                            </Tooltip>
                          </Stack>

                          <Divider sx={{ my: 1, borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }} />

                          <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.65rem' }}>
                            Merchant UPI ID (VPA)
                          </Typography>

                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                            <Box
                              sx={{
                                flexGrow: 1,
                                px: 1.25,
                                py: 0.75,
                                borderRadius: 1.5,
                                bgcolor: isDark ? 'rgba(0,0,0,0.4)' : '#f1f5f9',
                                border: '1px dashed',
                                borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.15)',
                                fontFamily: 'monospace',
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                color: isDark ? '#60a5fa' : '#1e40af',
                                wordBreak: 'break-all',
                              }}
                            >
                              {resolvedManualUpiId}
                            </Box>
                            <Button
                              onClick={handleCopyUpi}
                              variant={copiedUpi ? 'contained' : 'outlined'}
                              color={copiedUpi ? 'success' : 'primary'}
                              size="small"
                              startIcon={copiedUpi ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                              sx={{
                                minWidth: 90,
                                height: 36,
                                borderRadius: 2,
                                fontWeight: 700,
                                textTransform: 'none',
                                fontSize: '0.78rem',
                              }}
                            >
                              {copiedUpi ? 'Copied!' : 'Copy ID'}
                            </Button>
                          </Stack>
                        </Box>

                        {/* Open in Mobile App Deep Link */}
                        <Button
                          component="a"
                          href={upiDeepLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="contained"
                          color="success"
                          size="small"
                          endIcon={<LaunchIcon fontSize="small" />}
                          sx={{
                            borderRadius: 2,
                            fontWeight: 800,
                            py: 0.8,
                            textTransform: 'none',
                            boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)',
                          }}
                        >
                          Open in Any UPI App
                        </Button>

                        {/* Supported Apps icons row */}
                        <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                          {upiApps.map((app) => (
                            <Chip
                              key={app.name}
                              label={app.name}
                              size="small"
                              variant="outlined"
                              sx={{
                                height: 20,
                                fontSize: '0.62rem',
                                fontWeight: 700,
                                borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)',
                                color: 'text.secondary',
                              }}
                            />
                          ))}
                        </Stack>
                      </Stack>
                    </Grid>
                  </Grid>

                  <Divider sx={{ borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }} />

                  {/* Step 2 Header & Form */}
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }}>
                      <Chip
                        label="STEP 2"
                        size="small"
                        sx={{ height: 20, fontSize: '0.65rem', fontWeight: 800, bgcolor: '#4f46e5', color: '#fff' }}
                      />
                      <Typography variant="subtitle2" fontWeight={800} color="text.primary">
                        Submit Payment Proof & UTR
                      </Typography>
                    </Stack>

                    <Stack spacing={2}>
                      {/* Interactive File Dropzone Preview */}
                      <Box>
                        <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
                          Upload Screenshot *
                        </Typography>
                        {manualScreenshotUrl ? (
                          <Paper
                            elevation={0}
                            sx={{
                              p: 1.5,
                              borderRadius: 2.5,
                              bgcolor: isDark ? 'rgba(16, 185, 129, 0.12)' : 'rgba(16, 185, 129, 0.08)',
                              border: '1px solid #10b981',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                            }}
                          >
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Box
                                component="img"
                                src={manualScreenshotUrl}
                                alt="Screenshot preview"
                                sx={{ width: 44, height: 44, borderRadius: 1.5, objectFit: 'cover', border: '1px solid rgba(0,0,0,0.1)' }}
                              />
                              <Box>
                                <Typography variant="subtitle2" fontWeight={700} color="success.main" sx={{ lineHeight: 1.2 }}>
                                  Payment Proof Attached
                                </Typography>
                                <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                                  {screenshotFileName || 'payment_screenshot.png'}
                                </Typography>
                              </Box>
                            </Stack>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => {
                                setManualScreenshotUrl('');
                                setScreenshotFileName('');
                              }}
                            >
                              <DeleteOutlineIcon fontSize="small" />
                            </IconButton>
                          </Paper>
                        ) : (
                          <Paper
                            component="label"
                            elevation={0}
                            sx={{
                              p: 2.5,
                              borderRadius: 2.5,
                              border: '2px dashed',
                              borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
                              bgcolor: isDark ? 'rgba(255,255,255,0.02)' : '#ffffff',
                              textAlign: 'center',
                              cursor: 'pointer',
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: 1,
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                borderColor: '#10b981',
                                bgcolor: isDark ? 'rgba(16,185,129,0.05)' : 'rgba(16,185,129,0.02)',
                              },
                            }}
                          >
                            <input
                              type="file"
                              hidden
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                setScreenshotFileName(file.name);
                                void fileToDataUrl(file)
                                  .then((dataUrl) => setManualScreenshotUrl(dataUrl))
                                  .catch(() =>
                                    setFriendlyError({
                                      category: 'payment',
                                      title: 'Screenshot failed',
                                      message: 'Could not read screenshot image. Try again.',
                                      canRetry: false,
                                    }),
                                  );
                              }}
                            />
                            <CloudUploadIcon sx={{ fontSize: 32, color: '#10b981' }} />
                            <Box>
                              <Typography variant="body2" fontWeight={700} color="text.primary">
                                Click to Upload Payment Screenshot
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                Supports PNG, JPG or WEBP from GPay / PhonePe / Paytm receipt
                              </Typography>
                            </Box>
                          </Paper>
                        )}
                      </Box>

                      {/* UTR Number Input with Helper */}
                      <Box>
                        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mb: 0.5 }}>
                          <Typography variant="caption" fontWeight={700} color="text.secondary">
                            12-Digit UTR / Transaction Ref No. (Optional)
                          </Typography>
                          <Tooltip title="Look for 12-digit 'UTR', 'UPI Ref No', or 'Txn ID' on your payment confirmation screen in PhonePe/GPay">
                            <HelpOutlineIcon sx={{ fontSize: 14, color: 'text.secondary', cursor: 'pointer' }} />
                          </Tooltip>
                        </Stack>
                        <TextField
                          placeholder="e.g. 421598214309"
                          value={manualUtr}
                          onChange={(e) => setManualUtr(e.target.value.toUpperCase().replace(/\s/g, ''))}
                          size="small"
                          fullWidth
                          inputProps={{ maxLength: 16, style: { fontFamily: 'monospace', fontWeight: 600, letterSpacing: '0.05em' } }}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              bgcolor: isDark ? 'rgba(0,0,0,0.2)' : '#ffffff',
                            },
                          }}
                        />
                      </Box>
                    </Stack>
                  </Box>
                </Stack>
              ) : (
                <Alert severity="warning" sx={{ borderRadius: 2 }}>
                  Manual QR payment is currently disabled. Please use Razorpay.
                </Alert>
              )}
            </Paper>
          )}

          {/* Pricing Highlight Card */}
          <Paper
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 3,
              bgcolor: isDark ? 'rgba(79,70,229,0.08)' : 'rgba(79,70,229,0.04)',
              border: '1px solid',
              borderColor: isDark ? 'rgba(79,70,229,0.25)' : 'rgba(79,70,229,0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                Total Order Value
              </Typography>
              <Typography variant="h5" fontWeight={900} color="primary.main">
                {planLabel}
              </Typography>
            </Box>
            <Chip
              icon={<StarIcon sx={{ fontSize: '14px !important', color: '#f59e0b !important' }} />}
              label="Live Link Guarantee"
              size="small"
              sx={{
                bgcolor: isDark ? 'rgba(255,255,255,0.08)' : '#ffffff',
                fontWeight: 700,
                fontSize: '0.72rem',
                border: '1px solid',
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
              }}
            />
          </Paper>

          {/* Features Included Checklist */}
          <Box>
            <Typography variant="caption" fontWeight={700} sx={{ mb: 1, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
              What&apos;s Included
            </Typography>

            <Grid container spacing={1}>
              {features.map((feat) => (
                <Grid item xs={12} sm={6} key={feat}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleOutlineIcon sx={{ fontSize: 16, color: '#10b981', flexShrink: 0 }} />
                    <Typography variant="body2" fontWeight={600} color="text.primary" sx={{ fontSize: '0.8rem' }}>
                      {feat}
                    </Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Phase status / alerts */}
          {phase === 'activating' && (
            <Alert severity="info" icon={<CircularProgress size={20} />} sx={{ borderRadius: 3 }}>
              Payment received! Preparing and publishing your live site…
            </Alert>
          )}

          {phase === 'success' && paymentMethod === 'razorpay' && (
            <Alert severity="success" sx={{ borderRadius: 3 }}>
              Payment confirmed! Redirecting to your live link…
            </Alert>
          )}

          {manualSubmitted && (
            <Alert severity="success" sx={{ borderRadius: 3 }}>
              Payment proof submitted. Admin will verify UTR and approve deployment shortly.
            </Alert>
          )}

          {friendlyError && (
            <ActionableErrorAlert
              error={friendlyError}
              onRetry={friendlyError.canRetry ? startCheckout : undefined}
              onDismiss={() => setFriendlyError(null)}
            />
          )}

          <Divider sx={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }} />

          {/* Trust badge footer */}
          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
            <ShieldOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="caption" color="text.secondary" fontWeight={500}>
              Secured by 256-bit Razorpay Payment Gateway • 100% Verified Merchant
            </Typography>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: { xs: 2.5, sm: 3 }, pt: 0 }}>
        <Button
          onClick={onClose}
          disabled={busy}
          sx={{
            px: 3,
            py: 1,
            borderRadius: 2.5,
            fontWeight: 700,
            color: 'text.secondary',
          }}
        >
          Cancel
        </Button>

        <Button
          onClick={() =>
            void (paymentMethod === 'manual' ? submitManualForVerification() : startCheckout())
          }
          variant="contained"
          disabled={busy}
          size="large"
          sx={{
            px: 4,
            py: 1.2,
            borderRadius: 2.5,
            fontWeight: 800,
            fontSize: '0.95rem',
            background:
              paymentMethod === 'manual'
                ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                : 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
            boxShadow:
              paymentMethod === 'manual'
                ? '0 4px 16px rgba(16, 185, 129, 0.4)'
                : '0 4px 16px rgba(79, 70, 229, 0.4)',
            '&:hover': {
              background:
                paymentMethod === 'manual'
                  ? 'linear-gradient(135deg, #059669 0%, #047857 100%)'
                  : 'linear-gradient(135deg, #4338ca 0%, #4f46e5 100%)',
              boxShadow:
                paymentMethod === 'manual'
                  ? '0 6px 20px rgba(16, 185, 129, 0.5)'
                  : '0 6px 20px rgba(79, 70, 229, 0.5)',
            },
          }}
        >
          {busy ? (
            <>
              <CircularProgress size={18} color="inherit" sx={{ mr: 1 }} />
              {manualSubmitting
                ? 'Submitting…'
                : phase === 'activating'
                  ? 'Activating…'
                  : 'Processing…'}
            </>
          ) : paymentMethod === 'manual' ? (
            'Submit Proof for Verification'
          ) : (
            `Pay Now • ${quoteLoading || amountInr == null ? '...' : planLabel.split('/')[0].trim()}`
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
