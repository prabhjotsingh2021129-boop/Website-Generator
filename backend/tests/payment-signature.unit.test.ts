import { describe, expect, it } from 'vitest';
import crypto from 'crypto';
import { verifyRazorpaySignature } from '../src/services/payments/razorpayService.js';
import { env } from '../src/config/env.js';

describe('payment signature verification', () => {
  it('validates correct signature', () => {
    const orderId = 'order_123';
    const paymentId = 'pay_123';
    const signature = crypto
      .createHmac('sha256', env.RAZORPAY_KEY_SECRET)
      .update(`${orderId}|${paymentId}`)
      .digest('hex');

    expect(
      verifyRazorpaySignature({
        orderId,
        paymentId,
        signature,
      }),
    ).toBe(true);
  });

  it('rejects invalid signature', () => {
    expect(
      verifyRazorpaySignature({
        orderId: 'order_123',
        paymentId: 'pay_123',
        signature: 'invalid',
      }),
    ).toBe(false);
  });
});

