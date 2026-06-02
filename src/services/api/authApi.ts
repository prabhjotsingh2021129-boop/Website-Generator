import axios from 'axios';
import { apiClient } from './client';

function throwAuthApiError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { error?: string; message?: string } | undefined;
    const msg = data?.error ?? data?.message ?? error.message;
    throw new Error(msg);
  }
  throw error;
}

/** Ask backend to send a 6-digit OTP via Resend (email is not sent from the browser). */
export async function sendEmailOtp(email: string) {
  try {
    const { data } = await apiClient.post<{ message: string }>('/auth/send-otp', {
      email: email.trim(),
    });
    return data;
  } catch (e) {
    throwAuthApiError(e);
  }
}

/** Verify OTP with backend; returns Firebase custom token for client sign-in. */
export async function verifyEmailOtp(email: string, otp: string) {
  try {
    const { data } = await apiClient.post<{ token: string }>('/auth/verify-otp', {
      email: email.trim().toLowerCase(),
      otp: otp.trim(),
    });
    return data.token;
  } catch (e) {
    throwAuthApiError(e);
  }
}
