import { useEffect, useState } from 'react';
import {
  Alert,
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

const OTP_VALID_MINUTES = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { loginWithEmailOtp, confirmOtp } = useAuth();
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [friendlyError, setFriendlyError] = useState<FriendlyError | null>(null);
  const [loading, setLoading] = useState(false);
  const [otpSentAt, setOtpSentAt] = useState<number | null>(null);
  const [otpSentNotice, setOtpSentNotice] = useState(false);

  useEffect(() => {
    if (!open) {
      setStep('email');
      setOtp('');
      setFriendlyError(null);
      setOtpSentAt(null);
      setOtpSentNotice(false);
    }
  }, [open]);

  const submitEmail = async () => {
    setFriendlyError(null);
    if (!EMAIL_REGEX.test(email.trim())) {
      setFriendlyError({
        category: 'auth',
        title: 'Invalid email',
        message: 'Enter a valid email address to receive your verification code.',
        canRetry: false,
      });
      return;
    }
    setLoading(true);
    setOtpSentNotice(false);
    try {
      await loginWithEmailOtp(email.trim());
      setStep('otp');
      setOtp('');
      setOtpSentAt(Date.now());
      setOtpSentNotice(true);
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
    setOtp('');
    await submitEmail();
  };

  const otpExpiredLocally =
    otpSentAt !== null && Date.now() - otpSentAt > OTP_VALID_MINUTES * 60 * 1000;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{step === 'email' ? 'Sign in / Sign up' : 'Enter OTP'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {step === 'email'
              ? 'We will send a one-time code to your email address.'
              : `Enter the 6-digit code sent to ${email}.`}
          </Typography>
          {friendlyError && (
            <ActionableErrorAlert
              error={friendlyError}
              onRetry={
                friendlyError.category === 'otp' && step === 'otp'
                  ? resendOtp
                  : step === 'email'
                    ? submitEmail
                    : submitOtp
              }
              secondaryAction={
                step === 'otp'
                  ? { label: 'Change email', onClick: () => setStep('email') }
                  : undefined
              }
              onDismiss={() => setFriendlyError(null)}
            />
          )}
          {step === 'otp' && otpSentNotice && !friendlyError && (
            <Alert severity="success" onClose={() => setOtpSentNotice(false)}>
              Check your inbox at {email.trim()}. The code expires in {OTP_VALID_MINUTES} minutes.
            </Alert>
          )}
          {step === 'otp' && otpExpiredLocally && !friendlyError && (
            <ActionableErrorAlert
              error={{
                category: 'otp',
                title: 'OTP may have expired',
                message: 'Codes expire after 10 minutes. Resend to get a fresh OTP.',
                canRetry: true,
                retryLabel: 'Resend OTP',
              }}
              onRetry={resendOtp}
            />
          )}
          {step === 'email' ? (
            <TextField
              label="Email address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              fullWidth
              disabled={loading}
              autoComplete="email"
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
        {step === 'email' ? (
          <Button onClick={() => void submitEmail()} variant="contained" disabled={loading}>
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
