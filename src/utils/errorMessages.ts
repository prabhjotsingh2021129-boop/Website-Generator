import axios from 'axios';

export type ErrorCategory =
  | 'auth'
  | 'otp'
  | 'payment'
  | 'project'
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

function axiosMessage(error: unknown): string | undefined {
  if (!axios.isAxiosError(error)) return undefined;
  const data = error.response?.data as { message?: string; error?: string } | undefined;
  return data?.message ?? data?.error ?? error.message;
}

export function getFriendlyError(error: unknown, context?: ErrorCategory): FriendlyError {
  const apiMsg = axiosMessage(error);
  const raw = error instanceof Error ? error.message : String(error);

  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    if (status === 429) {
      return {
        category: context === 'otp' ? 'otp' : 'auth',
        title: 'Too many attempts',
        message: apiMsg ?? 'Please wait before trying again.',
        canRetry: true,
        retryLabel: 'Try later',
      };
    }
    if (status === 402) {
      return {
        category: 'payment',
        title: 'Access expired',
        message: apiMsg ?? 'Your project requires an active plan. Purchase or renew a plan to publish.',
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
        'Payment went through but your project access is not ready yet. Wait a few seconds, then retry publishing.',
      canRetry: true,
      retryLabel: 'Retry',
    };
  }


  if (raw.includes('OTP session not found')) {
    return {
      category: 'otp',
      title: 'OTP session lost',
      message: 'Send OTP again from the email step.',
      canRetry: true,
      retryLabel: 'Send OTP again',
    };
  }

  if (raw.includes('template') || context === 'project') {
    return {
      category: 'project',
      title: 'Project update failed',
      message: apiMsg ?? raw,
      canRetry: true,
      retryLabel: 'Retry',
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
