import { afterEach, describe, expect, it } from 'vitest';
import {
  clearOtpStore,
  peekOtpForTest,
  sendEmailOTP,
  verifyEmailOTP,
} from '../src/services/otpService.js';

describe('otpService', () => {
  afterEach(() => {
    clearOtpStore();
  });

  it('verifies correct OTP and rejects reuse', async () => {
    await sendEmailOTP('test@example.com');
    const otp = peekOtpForTest('test@example.com');
    expect(otp).toHaveLength(6);

    const ok = verifyEmailOTP('test@example.com', otp!);
    expect(ok.valid).toBe(true);

    const again = verifyEmailOTP('test@example.com', otp!);
    expect(again.valid).toBe(false);
  });

  it('rejects incorrect OTP with attempts remaining', async () => {
    await sendEmailOTP('user@example.com');
    const bad = verifyEmailOTP('user@example.com', '000000');
    expect(bad.valid).toBe(false);
    if (!bad.valid) {
      expect(bad.reason).toContain('Incorrect OTP');
    }
  });

  it('rejects when no OTP was sent', () => {
    const result = verifyEmailOTP('missing@example.com', '123456');
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.reason).toContain('No OTP found');
    }
  });
});
