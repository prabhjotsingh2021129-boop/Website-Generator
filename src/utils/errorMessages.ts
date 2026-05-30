import axios from 'axios';

export type ErrorCategory =
  | 'auth'
  | 'otp'
  | 'payment'
  | 'generation'
  | 'download'
  | 'network'
  | 'server'
  | 'unknown';

export interface FriendlyError {
  category: ErrorCategory;
  title: string;
  message: string;
  canRetry: boolean;
  retryLabel?: string;
}

function firebaseCode(error: unknown): string | undefined {
  const code = (error as { code?: string })?.code;
  return typeof code === 'string' ? code : undefined;
}

function axiosMessage(error: unknown): string | undefined {
  if (!axios.isAxiosError(error)) return undefined;
  const data = error.response?.data as { message?: string } | undefined;
  return data?.message ?? error.message;
}

export function getFriendlyError(error: unknown, context?: ErrorCategory): FriendlyError {
  const code = firebaseCode(error);
  const apiMsg = axiosMessage(error);
  const raw = error instanceof Error ? error.message : String(error);

  if (code === 'auth/invalid-verification-code') {
    return {
      category: 'otp',
      title: 'Incorrect OTP',
      message: 'The code you entered is wrong. Check SMS and try again, or resend a new OTP.',
      canRetry: true,
      retryLabel: 'Try again',
    };
  }

  if (code === 'auth/code-expired') {
    return {
      category: 'otp',
      title: 'OTP expired',
      message: 'This code has expired. Tap “Resend OTP” to get a new one.',
      canRetry: true,
      retryLabel: 'Resend OTP',
    };
  }

  if (code === 'auth/too-many-requests') {
    return {
      category: 'auth',
      title: 'Too many attempts',
      message: 'Please wait a few minutes before requesting another OTP.',
      canRetry: true,
      retryLabel: 'Try later',
    };
  }

  if (code === 'auth/billing-not-enabled' || raw.includes('billing-not-enabled')) {
    return {
      category: 'auth',
      title: 'SMS not available',
      message:
        'Firebase Phone Auth needs billing enabled, or use a test phone number in Firebase Console → Authentication → Phone → Test numbers.',
      canRetry: false,
    };
  }

  if (code === 'auth/operation-not-allowed' || raw.includes('operation-not-allowed')) {
    return {
      category: 'auth',
      title: 'Phone login not enabled',
      message: 'Enable Phone sign-in and allow your region (e.g. India +91) in Firebase Authentication settings.',
      canRetry: false,
    };
  }

  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    if (status === 402) {
      return {
        category: 'payment',
        title: 'Access expired',
        message: 'Your 90-day download window ended. Repurchase to download again.',
        canRetry: true,
        retryLabel: 'Repurchase',
      };
    }
    if (status === 401) {
      return {
        category: 'auth',
        title: 'Session expired',
        message: 'Please sign in again to continue.',
        canRetry: true,
        retryLabel: 'Sign in',
      };
    }
    if (status && status >= 500) {
      return {
        category: 'server',
        title: 'Server error',
        message: apiMsg ?? 'Something went wrong on our side. Please try again in a moment.',
        canRetry: true,
        retryLabel: 'Retry',
      };
    }
    if (error.code === 'ECONNABORTED' || raw.includes('timeout')) {
      return {
        category: 'network',
        title: 'Request timed out',
        message: 'The server took too long to respond. Check your connection and retry.',
        canRetry: true,
        retryLabel: 'Retry',
      };
    }
    if (!error.response) {
      return {
        category: 'network',
        title: 'Connection problem',
        message: 'Could not reach the server. Make sure the backend is running on port 8080.',
        canRetry: true,
        retryLabel: 'Retry',
      };
    }
  }

  if (raw.includes('still activating') || raw.includes('activating')) {
    return {
      category: 'payment',
      title: 'Access still activating',
      message:
        'Payment went through but your download access is not ready yet. Wait a few seconds, then tap Retry download.',
      canRetry: true,
      retryLabel: 'Retry download',
    };
  }

  if (context === 'generation' || raw.includes('generate-zip')) {
    return {
      category: 'generation',
      title: 'Could not prepare download',
      message:
        apiMsg ??
        'We could not register your project version on the server. Check your connection and try again.',
      canRetry: true,
      retryLabel: 'Retry',
    };
  }

  if (raw.includes('OTP session not found')) {
    return {
      category: 'otp',
      title: 'OTP session lost',
      message: 'Send OTP again from the phone step.',
      canRetry: true,
      retryLabel: 'Send OTP again',
    };
  }

  if (raw.includes('ZIP') || raw.includes('template') || context === 'download') {
    return {
      category: 'download',
      title: 'Download failed',
      message: apiMsg ?? raw ?? 'We could not build your ZIP. Fix any form errors and try again.',
      canRetry: true,
      retryLabel: 'Retry download',
    };
  }

  if (context === 'payment' || raw.toLowerCase().includes('payment')) {
    return {
      category: 'payment',
      title: 'Payment issue',
      message: apiMsg ?? raw ?? 'Payment could not be completed. You can try again safely.',
      canRetry: true,
      retryLabel: 'Try payment again',
    };
  }

  return {
    category: context ?? 'unknown',
    title: 'Something went wrong',
    message: apiMsg ?? raw ?? 'An unexpected error occurred.',
    canRetry: true,
    retryLabel: 'Retry',
  };
}
