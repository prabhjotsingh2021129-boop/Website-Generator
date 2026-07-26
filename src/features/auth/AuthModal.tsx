import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  Divider,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  useTheme,
  Chip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import EditIcon from '@mui/icons-material/Edit';

import { useAuth } from './AuthContext';
import { ActionableErrorAlert } from '@/components/common/ActionableErrorAlert';
import { getFriendlyError, type FriendlyError } from '@/utils/errorMessages';

const OTP_VALID_MINUTES = 10;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function GoogleIconSvg() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

function FacebookIconSvg() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function AuthModal({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const { loginWithEmailOtp, confirmOtp, signInWithGoogle, signInWithFacebook } = useAuth();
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

  const signInWithProvider = async (provider: 'google' | 'facebook') => {
    setFriendlyError(null);
    setLoading(true);
    try {
      if (provider === 'google') {
        await signInWithGoogle();
      } else {
        await signInWithFacebook();
      }
      onSuccess();
      onClose();
    } catch (e) {
      setFriendlyError(getFriendlyError(e, 'auth'));
    } finally {
      setLoading(false);
    }
  };

  const otpExpiredLocally =
    otpSentAt !== null && Date.now() - otpSentAt > OTP_VALID_MINUTES * 60 * 1000;

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        sx: {
          borderRadius: '28px',
          overflow: 'hidden',
          bgcolor: isDark ? 'rgba(15, 23, 42, 0.95)' : '#ffffff',
          backgroundImage: isDark
            ? 'radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(236, 72, 153, 0.12) 0px, transparent 50%)'
            : 'radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.06) 0px, transparent 50%), radial-gradient(at 100% 100%, rgba(236, 72, 153, 0.05) 0px, transparent 50%)',
          backdropFilter: 'blur(20px)',
          border: '1.5px solid',
          borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)',
          boxShadow: isDark
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
            : '0 25px 50px -12px rgba(99, 102, 241, 0.15)',
        },
      }}
    >
      <Box sx={{ position: 'relative', p: { xs: 3, sm: 3.5 } }}>
        {/* Top Header Controls */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          {step === 'otp' ? (
            <IconButton
              size="small"
              onClick={() => setStep('email')}
              disabled={loading}
              sx={{
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
                '&:hover': { bgcolor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)' },
              }}
            >
              <ArrowBackIcon fontSize="small" />
            </IconButton>
          ) : (
            <Chip
              icon={<AutoAwesomeIcon sx={{ fontSize: 14, color: '#818cf8 !important' }} />}
              label="Instant Access"
              size="small"
              sx={{
                fontWeight: 800,
                fontSize: '0.7rem',
                bgcolor: isDark ? 'rgba(99, 102, 241, 0.18)' : 'rgba(99, 102, 241, 0.08)',
                color: isDark ? '#a5b4fc' : '#4f46e5',
                border: '1px solid',
                borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(99, 102, 241, 0.18)',
              }}
            />
          )}

          <IconButton
            size="small"
            onClick={onClose}
            disabled={loading}
            sx={{
              bgcolor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
              '&:hover': { bgcolor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>

        {/* Hero Title & Subtitle */}
        <Box sx={{ mb: 3, textAlign: 'left' }}>
          <Typography
            variant="h5"
            fontWeight={900}
            sx={{
              letterSpacing: '-0.02em',
              fontSize: { xs: '1.4rem', sm: '1.65rem' },
              color: 'text.primary',
            }}
          >
            {step === 'email' ? 'Welcome to SiteGen' : 'Verify Your Email'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.6, fontSize: '0.9rem', lineHeight: 1.5 }}>
            {step === 'email'
              ? 'Sign in or create your account in seconds with one-click social auth or instant email passkey.'
              : `We sent a 6-digit verification code to standard email.`}
          </Typography>
        </Box>

        {/* Errors & Notices */}
        <Stack spacing={2} sx={{ mb: 2 }}>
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
            <Alert severity="success" onClose={() => setOtpSentNotice(false)} sx={{ borderRadius: 3, fontWeight: 600 }}>
              Code sent! Check <strong>{email.trim()}</strong>. Valid for {OTP_VALID_MINUTES} mins.
            </Alert>
          )}
          {step === 'otp' && otpExpiredLocally && !friendlyError && (
            <ActionableErrorAlert
              error={{
                category: 'otp',
                title: 'OTP may have expired',
                message: 'Codes expire after 10 minutes. Resend to get a fresh code.',
                canRetry: true,
                retryLabel: 'Resend Code',
              }}
              onRetry={resendOtp}
            />
          )}
        </Stack>

        {/* Main Content Area */}
        <DialogContent sx={{ p: 0, overflow: 'visible' }}>
          {step === 'email' ? (
            <Stack spacing={2}>
              {/* Social Login Buttons */}
              <Button
                variant="outlined"
                fullWidth
                startIcon={<GoogleIconSvg />}
                onClick={() => void signInWithProvider('google')}
                disabled={loading}
                sx={{
                  py: 1.3,
                  borderRadius: 3.5,
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  textTransform: 'none',
                  color: isDark ? '#f8fafc !important' : '#0f172a !important',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
                  bgcolor: isDark ? 'rgba(255, 255, 255, 0.04)' : '#ffffff',
                  boxShadow: isDark ? 'none' : '0 2px 10px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: loading ? 'not-allowed !important' : 'pointer !important',
                  '&:hover': {
                    borderColor: '#4285F4',
                    bgcolor: isDark ? 'rgba(66, 133, 244, 0.12)' : 'rgba(66, 133, 244, 0.06)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 16px rgba(66, 133, 244, 0.18)',
                  },
                  '&.Mui-disabled': {
                    color: isDark ? 'rgba(255,255,255,0.5) !important' : 'rgba(0,0,0,0.4) !important',
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  },
                }}
              >
                Continue with Google
              </Button>

              <Button
                variant="outlined"
                fullWidth
                startIcon={<FacebookIconSvg />}
                onClick={() => void signInWithProvider('facebook')}
                disabled={loading}
                sx={{
                  py: 1.3,
                  borderRadius: 3.5,
                  fontWeight: 800,
                  fontSize: '0.92rem',
                  textTransform: 'none',
                  color: isDark ? '#f8fafc !important' : '#0f172a !important',
                  borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
                  bgcolor: isDark ? 'rgba(255, 255, 255, 0.04)' : '#ffffff',
                  boxShadow: isDark ? 'none' : '0 2px 10px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: loading ? 'not-allowed !important' : 'pointer !important',
                  '&:hover': {
                    borderColor: '#1877F2',
                    bgcolor: isDark ? 'rgba(24, 119, 242, 0.12)' : 'rgba(24, 119, 242, 0.06)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 16px rgba(24, 119, 242, 0.18)',
                  },
                  '&.Mui-disabled': {
                    color: isDark ? 'rgba(255,255,255,0.5) !important' : 'rgba(0,0,0,0.4) !important',
                    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  },
                }}
              >
                Continue with Facebook
              </Button>

              <Divider
                sx={{
                  my: 1,
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: 'text.secondary',
                  letterSpacing: '0.06em',
                  '&::before, &::after': {
                    borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.1)',
                  },
                }}
              >
                OR USE EMAIL OTP
              </Divider>

              {/* Email Address Input */}
              <TextField
                label="Email address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && email.trim() && !loading) {
                    void submitEmail();
                  }
                }}
                placeholder="you@company.com"
                fullWidth
                disabled={loading}
                autoComplete="email"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon fontSize="small" sx={{ color: '#6366f1' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 3.5,
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)',
                    '&.Mui-focused': {
                      boxShadow: '0 0 0 3px rgba(99, 102, 241, 0.25)',
                    },
                  },
                }}
              />

              {/* Primary Action Button */}
              <Button
                onClick={() => void submitEmail()}
                variant="contained"
                disabled={loading || !email.trim()}
                fullWidth
                sx={{
                  py: 1.4,
                  borderRadius: 3.5,
                  fontWeight: 800,
                  fontSize: '1rem',
                  textTransform: 'none',
                  color: '#ffffff !important',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%) !important',
                  boxShadow: '0 8px 22px -4px rgba(79, 70, 229, 0.45)',
                  transition: 'all 0.25s ease',
                  cursor: loading || !email.trim() ? 'not-allowed !important' : 'pointer !important',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #4338ca 0%, #db2777 100%) !important',
                    boxShadow: '0 12px 28px -4px rgba(79, 70, 229, 0.6)',
                    transform: 'translateY(-1px)',
                  },
                  '&.Mui-disabled': {
                    color: '#ffffff !important',
                    opacity: 0.55,
                    background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%) !important',
                    boxShadow: 'none',
                  },
                }}
              >
                {loading ? <CircularProgress size={24} sx={{ color: '#ffffff' }} /> : 'Send OTP Code'}
              </Button>
            </Stack>
          ) : (
            /* Step 2: OTP Verification */
            <Stack spacing={2.5}>
              {/* Target Email Chip */}
              <Box
                sx={{
                  p: 1.5,
                  px: 2,
                  borderRadius: 3,
                  bgcolor: isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.08)',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(99, 102, 241, 0.3)' : 'rgba(99, 102, 241, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center" sx={{ overflow: 'hidden' }}>
                  <EmailIcon sx={{ fontSize: 18, color: '#6366f1' }} />
                  <Typography variant="body2" fontWeight={700} noWrap sx={{ color: 'text.primary' }}>
                    {email}
                  </Typography>
                </Stack>
                <Button
                  size="small"
                  startIcon={<EditIcon sx={{ fontSize: 14 }} />}
                  onClick={() => setStep('email')}
                  disabled={loading}
                  sx={{
                    minWidth: 'auto',
                    p: '3px 10px',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    textTransform: 'none',
                    borderRadius: 2,
                    cursor: 'pointer !important',
                  }}
                >
                  Change
                </Button>
              </Box>

              {/* OTP Code Input */}
              <TextField
                label="6-Digit OTP Code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && otp.length === 6 && !loading) {
                    void submitOtp();
                  }
                }}
                placeholder="• • • • • •"
                fullWidth
                disabled={loading}
                autoFocus
                inputProps={{
                  inputMode: 'numeric',
                  autoComplete: 'one-time-code',
                  style: { letterSpacing: '0.4em', textAlign: 'center', fontWeight: 800, fontSize: '1.25rem' },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon fontSize="small" sx={{ color: '#6366f1' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    borderRadius: 3.5,
                    bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)',
                  },
                }}
              />

              {/* Verify & Resend Buttons */}
              <Stack spacing={1.5}>
                <Button
                  onClick={() => void submitOtp()}
                  variant="contained"
                  disabled={loading || otp.length < 6}
                  fullWidth
                  sx={{
                    py: 1.4,
                    borderRadius: 3.5,
                    fontWeight: 800,
                    fontSize: '1rem',
                    textTransform: 'none',
                    color: '#ffffff !important',
                    background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%) !important',
                    boxShadow: '0 8px 22px -4px rgba(79, 70, 229, 0.45)',
                    transition: 'all 0.25s ease',
                    cursor: loading || otp.length < 6 ? 'not-allowed !important' : 'pointer !important',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #4338ca 0%, #db2777 100%) !important',
                      boxShadow: '0 12px 28px -4px rgba(79, 70, 229, 0.6)',
                      transform: 'translateY(-1px)',
                    },
                    '&.Mui-disabled': {
                      color: '#ffffff !important',
                      opacity: 0.55,
                      background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%) !important',
                      boxShadow: 'none',
                    },
                  }}
                >
                  {loading ? <CircularProgress size={24} sx={{ color: '#ffffff' }} /> : 'Verify Code & Sign In'}
                </Button>

                <Button
                  onClick={() => void resendOtp()}
                  disabled={loading}
                  fullWidth
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    textTransform: 'none',
                    color: 'text.secondary',
                    cursor: loading ? 'not-allowed !important' : 'pointer !important',
                    '&:hover': { color: 'text.primary' },
                  }}
                >
                  Didn't receive code? Resend OTP
                </Button>
              </Stack>
            </Stack>
          )}
        </DialogContent>

        {/* Footer Security Assurance */}
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" sx={{ mt: 3, pt: 2, borderTop: '1px solid', borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)' }}>
          <ShieldOutlinedIcon sx={{ fontSize: 15, color: '#10b981' }} />
          <Typography variant="caption" color="text.secondary" fontWeight={600} sx={{ fontSize: '0.76rem' }}>
            100% Passwordless & Secure Auth
          </Typography>
        </Stack>
      </Box>
    </Dialog>
  );
}
