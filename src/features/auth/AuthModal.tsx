import { useEffect, useState } from 'react';
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useAuth } from './AuthContext';
import { ActionableErrorAlert } from '@/components/common/ActionableErrorAlert';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';

const OTP_VALID_MINUTES = 5;

export function AuthModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { loginWithPhoneOtp, confirmOtp } = useAuth();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('+91');
  const [otp, setOtp] = useState('');
  const [friendlyError, setFriendlyError] = useState<FriendlyError | null>(null);
  const [loading, setLoading] = useState(false);
  const [otpSentAt, setOtpSentAt] = useState<number | null>(null);

  useEffect(() => {
    if (!open) {
      setStep('phone');
      setOtp('');
      setFriendlyError(null);
      setOtpSentAt(null);
    }
  }, [open]);

  const submitPhone = async () => {
    setFriendlyError(null);
    setLoading(true);
    try {
      await loginWithPhoneOtp(phone);
      setStep('otp');
      setOtp('');
      setOtpSentAt(Date.now());
    } catch (e) {
      setFriendlyError(getFriendlyError(e, 'auth'));
    } finally {
      setLoading(false);
    }
  };

  const submitOtp = async () => {
    setFriendlyError(null);
    setLoading(true);
    try {
      await confirmOtp(otp);
      onSuccess();
      onClose();
    } catch (e) {
      setFriendlyError(getFriendlyError(e, 'otp'));
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    setStep('phone');
    setOtp('');
    await submitPhone();
  };

  const otpExpiredLocally =
    otpSentAt !== null && Date.now() - otpSentAt > OTP_VALID_MINUTES * 60 * 1000;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{step === 'phone' ? 'Sign in / Sign up' : 'Enter OTP'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {step === 'phone'
              ? 'We will send a one-time code to your mobile number.'
              : `Enter the ${OTP_VALID_MINUTES}-digit code sent to ${phone}.`}
          </Typography>
          {friendlyError && (
            <ActionableErrorAlert
              error={friendlyError}
              onRetry={
                friendlyError.category === 'otp' && step === 'otp'
                  ? resendOtp
                  : step === 'phone'
                    ? submitPhone
                    : submitOtp
              }
              secondaryAction={
                step === 'otp'
                  ? { label: 'Change number', onClick: () => setStep('phone') }
                  : undefined
              }
              onDismiss={() => setFriendlyError(null)}
            />
          )}
          {step === 'otp' && otpExpiredLocally && !friendlyError && (
            <ActionableErrorAlert
              error={{
                category: 'otp',
                title: 'OTP may have expired',
                message: 'Codes usually expire after a few minutes. Resend to get a fresh OTP.',
                canRetry: true,
                retryLabel: 'Resend OTP',
              }}
              onRetry={resendOtp}
            />
          )}
          {step === 'phone' ? (
            <TextField
              label="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+919876543210"
              fullWidth
              disabled={loading}
            />
          ) : (
            <TextField
              label="OTP code"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="6-digit code"
              fullWidth
              disabled={loading}
              inputProps={{ inputMode: 'numeric', autoComplete: 'one-time-code' }}
            />
          )}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        {step === 'phone' ? (
          <Button onClick={() => void submitPhone()} variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={22} color="inherit" /> : 'Send OTP'}
          </Button>
        ) : (
          <>
            <Button onClick={() => void resendOtp()} disabled={loading}>
              Resend OTP
            </Button>
            <Button onClick={() => void submitOtp()} variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={22} color="inherit" /> : 'Verify'}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
