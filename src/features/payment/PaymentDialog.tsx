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
  Typography,
} from '@mui/material';
import {
  createCheckoutOrder,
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
  const [phase, setPhase] = useState<'idle' | 'checkout' | 'activating' | 'success'>('idle');
  const [friendlyError, setFriendlyError] = useState<FriendlyError | null>(null);
  const planLabel = useMemo(
    () => 'One-time payment • Unlimited re-download for 90 days',
    [],
  );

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
      const order = await createCheckoutOrder(projectId);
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
      <DialogTitle>Unlock source download</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant="body2">{planLabel}</Typography>
          <Typography variant="body2" color="text.secondary">
            Payment unlocks this project only. You can regenerate and download anytime for 90 days.
          </Typography>
          {phase === 'activating' && (
            <Alert severity="info">
              Payment received. Activating your download access…
            </Alert>
          )}
          {phase === 'success' && (
            <Alert severity="success">Success! Starting your download…</Alert>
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
