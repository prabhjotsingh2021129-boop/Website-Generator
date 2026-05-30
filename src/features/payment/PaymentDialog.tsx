import { useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material';
import { createCheckoutOrder, verifyClientPayment } from '@/services/api/billingApi';

interface RazorpayWindow extends Window {
  Razorpay: new (options: Record<string, unknown>) => {
    open: () => void;
  };
}

async function loadRazorpayScript() {
  if ((window as unknown as RazorpayWindow).Razorpay) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Razorpay script'));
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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const planLabel = useMemo(
    () => 'One-time payment • Unlimited re-download for 90 days',
    [],
  );

  const pay = async () => {
    setError('');
    setLoading(true);
    try {
      await loadRazorpayScript();
      const order = await createCheckoutOrder(projectId);
      const RazorpayCtor = (window as unknown as RazorpayWindow).Razorpay;
      const razorpay = new RazorpayCtor({
        key: order.razorpay.keyId,
        amount: order.razorpay.amount,
        currency: order.razorpay.currency,
        name: 'Prabhjot Local Site Generator',
        description: `Project access for ${businessName}`,
        order_id: order.razorpay.orderId,
        handler: async (response: Record<string, string>) => {
          await verifyClientPayment({
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          });
          await onPaid();
          onClose();
        },
        theme: { color: '#4f46e5' },
      });
      razorpay.open();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Unlock source download</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant="body2">{planLabel}</Typography>
          <Typography variant="body2" color="text.secondary">
            Payment unlocks this project only, with unlimited download/regeneration for 90 days.
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={pay} variant="contained" disabled={loading}>
          Pay now
        </Button>
      </DialogActions>
    </Dialog>
  );
}

