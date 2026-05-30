import { describe, expect, it } from 'vitest';
import dayjs from 'dayjs';
import {
  computeEntitlementWindow,
  getEntitlementStatus,
} from '../src/services/entitlement/entitlementService.js';

describe('entitlement logic', () => {
  it('creates a 90-day window', () => {
    const from = new Date('2026-01-01T00:00:00.000Z');
    const { validFrom, validUntil } = computeEntitlementWindow(from, 90);
    expect(validFrom.toISOString()).toBe('2026-01-01T00:00:00.000Z');
    expect(dayjs(validUntil).diff(dayjs(validFrom), 'day')).toBe(90);
  });

  it('returns active when validUntil in future', () => {
    const status = getEntitlementStatus(dayjs().add(1, 'day').toDate(), 'active');
    expect(status).toBe('active');
  });

  it('returns expired when validUntil in past', () => {
    const status = getEntitlementStatus(dayjs().subtract(1, 'day').toDate(), 'active');
    expect(status).toBe('expired');
  });
});

