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
  Typography,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import StarIcon from '@mui/icons-material/Star';
import {
  createCheckoutOrder,
  getCheckoutQuote,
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
  onClose,
  onPaid,
}: {
  open: boolean;
  projectId: string;
  businessName: string;
  onClose: () => void;
  onPaid: () => Promise<void> | void;
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [durationYears, setDurationYears] = useState<1 | 2 | 5>(1);
  const [phase, setPhase] = useState<'idle' | 'checkout' | 'activating' | 'success'>('idle');
  const [friendlyError, setFriendlyError] = useState<FriendlyError | null>(null);
  const [amountInr, setAmountInr] = useState<number | null>(null);
  const [quoteLoading, setQuoteLoading] = useState(false);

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

  const busy = phase === 'checkout' || phase === 'activating';

  const features = [
    'Instant Live Public URL & Hosting',
    'Custom Digital Business Card & Contact Save',
    'High-Resolution Dynamic QR Code',
    'Full SEO Optimization & Fast Global CDN',
  ];

  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: { xs: 4, sm: 6 },
          bgcolor: isDark ? '#0b0f19' : '#ffffff',
          backgroundImage: isDark
            ? 'radial-gradient(ellipse at top right, rgba(79, 70, 229, 0.15), transparent 60%)'
            : 'radial-gradient(ellipse at top right, rgba(79, 70, 229, 0.08), transparent 60%)',
          border: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
          boxShadow: isDark
            ? '0 25px 50px -12px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)'
            : '0 25px 50px -12px rgba(0,0,0,0.15)',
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
        }}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2.5,
              background: 'linear-gradient(135deg, #4f46e5 0%, #a855f7 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 14px rgba(79, 70, 229, 0.4)',
            }}
          >
            <FlashOnIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={800} sx={{ letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Unlock Live Publish
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Project: <Box component="span" sx={{ fontWeight: 700, color: 'primary.main' }}>{businessName || 'Business Project'}</Box>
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
          {/* Plan Duration Selector Cards */}
          <Box>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.75rem' }}>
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
                        p: 1.5,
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
                One-Time Payment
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
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.75rem' }}>
              What&apos;s Included
            </Typography>

            <Stack spacing={1}>
              {features.map((feat) => (
                <Stack key={feat} direction="row" spacing={1.25} alignItems="center">
                  <CheckCircleOutlineIcon sx={{ fontSize: 18, color: '#10b981' }} />
                  <Typography variant="body2" fontWeight={600} color="text.primary" sx={{ fontSize: '0.85rem' }}>
                    {feat}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>

          {/* Phase status / alerts */}
          {phase === 'activating' && (
            <Alert severity="info" icon={<CircularProgress size={20} />} sx={{ borderRadius: 3 }}>
              Payment received. Preparing and publishing your live site…
            </Alert>
          )}

          {phase === 'success' && (
            <Alert severity="success" sx={{ borderRadius: 3 }}>
              Payment confirmed! Redirecting to your live link…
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
              Secured by 256-bit Razorpay Payment Gateway • Instant Live Link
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
          onClick={() => void startCheckout()}
          variant="contained"
          disabled={busy}
          size="large"
          sx={{
            px: 4,
            py: 1.2,
            borderRadius: 2.5,
            fontWeight: 800,
            fontSize: '0.95rem',
            background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
            boxShadow: '0 4px 16px rgba(79, 70, 229, 0.4)',
            '&:hover': {
              background: 'linear-gradient(135deg, #4338ca 0%, #4f46e5 100%)',
              boxShadow: '0 6px 20px rgba(79, 70, 229, 0.5)',
            },
          }}
        >
          {busy ? (
            <>
              <CircularProgress size={18} color="inherit" sx={{ mr: 1 }} />
              {phase === 'activating' ? 'Activating…' : 'Processing…'}
            </>
          ) : (
            `Pay Now • ${quoteLoading || amountInr == null ? '...' : planLabel.split('/')[0].trim()}`
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

