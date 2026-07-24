import { useMemo, useState } from 'react';
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import {
  createCheckoutOrder,
  verifyClientPayment,
} from '@/services/api/billingApi';
import type { ProjectType } from '@/types/project';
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

const PLAN_PRICES_INR: Record<ProjectType, Record<1 | 2 | 5, number>> = {
  'business-card': { 1: 300, 2: 500, 5: 1000 },
  'mini-site': { 1: 500, 2: 800, 5: 2000 },
  website: { 1: 1000, 2: 1800, 5: 3500 },
};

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
  projectType,
  businessName,
  onClose,
  onPaid,
}: {
  open: boolean;
  projectId: string;
  projectType: ProjectType;
  businessName: string;
  onClose: () => void;
  onPaid: () => Promise<void> | void;
}) {
  const [durationYears, setDurationYears] = useState<1 | 2 | 5>(1);
  const [phase, setPhase] = useState<'idle' | 'checkout' | 'activating' | 'success'>('idle');
  const [friendlyError, setFriendlyError] = useState<FriendlyError | null>(null);
  const [amountInr, setAmountInr] = useState<number | null>(null);
  const planLabel = useMemo(() => {
    const selectedPrice = PLAN_PRICES_INR[projectType][durationYears];
    if (selectedPrice > 0) return `One-time payment • ${durationYears} year plan • INR ${selectedPrice}`;
    if (!amountInr) return `One-time payment • ${durationYears} year plan`;
    return `One-time payment • ${durationYears} year plan • INR ${amountInr}`;
  }, [amountInr, durationYears, projectType]);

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

  return (
    <Dialog open={open} onClose={busy ? undefined : onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Unlock live publish</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant="subtitle2" fontWeight={700}>
            Select plan duration
          </Typography>
          <ToggleButtonGroup
            exclusive
            fullWidth
            value={durationYears}
            onChange={(_, value: 1 | 2 | 5 | null) => {
              if (value) setDurationYears(value);
            }}
            disabled={busy}
            size="small"
          >
            <ToggleButton value={1}>1 year</ToggleButton>
            <ToggleButton value={2}>2 years</ToggleButton>
            <ToggleButton value={5}>5 years</ToggleButton>
          </ToggleButtonGroup>
          <Typography variant="body2">{planLabel}</Typography>
          <Typography variant="body2" color="text.secondary">
            Payment unlocks this project only. Live link stays active for selected plan duration.
          </Typography>
          {phase === 'activating' && (
            <Alert severity="info">
              Payment received. Publishing your live site…
            </Alert>
          )}
          {phase === 'success' && (
            <Alert severity="success">Success! Your live link is being prepared…</Alert>
          )}
          {friendlyError && (
            <ActionableErrorAlert
              error={friendlyError}
              onRetry={friendlyError.canRetry ? startCheckout : undefined}
              onDismiss={() => setFriendlyError(null)}
            />
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={busy}>
          Cancel
        </Button>
        <Button onClick={() => void startCheckout()} variant="contained" disabled={busy}>
          {busy ? (
            <>
              <CircularProgress size={18} color="inherit" sx={{ mr: 1 }} />
              {phase === 'activating' ? 'Activating…' : 'Opening…'}
            </>
          ) : (
            'Pay now'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
