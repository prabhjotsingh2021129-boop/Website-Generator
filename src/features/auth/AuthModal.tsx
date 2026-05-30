import { useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useAuth } from './AuthContext';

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
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submitPhone = async () => {
    setError('');
    setLoading(true);
    try {
      await loginWithPhoneOtp(phone);
      setStep('otp');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const submitOtp = async () => {
    setError('');
    setLoading(true);
    try {
      await confirmOtp(otp);
      onSuccess();
      onClose();
      setStep('phone');
      setOtp('');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>Login / Signup</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Login is required before payment and source download.
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          {step === 'phone' ? (
            <TextField
              label="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+919876543210"
              fullWidth
            />
          ) : (
            <TextField
              label="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              fullWidth
            />
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        {step === 'phone' ? (
          <Button onClick={submitPhone} variant="contained" disabled={loading}>
            Send OTP
          </Button>
        ) : (
          <Button onClick={submitOtp} variant="contained" disabled={loading}>
            Verify OTP
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}

