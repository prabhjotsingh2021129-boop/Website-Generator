import { describe, expect, it } from 'vitest';
import dayjs from 'dayjs';
import {
  computeEntitlementWindow,
  getEntitlementStatus,
} from '../src/services/entitlement/entitlementService.js';

describe('entitlement logic', () => {
  it.each([1, 2, 5] as const)('creates a %i-year window', (years) => {
    const from = new Date('2026-01-01T00:00:00.000Z');
    const { validFrom, validUntil } = computeEntitlementWindow(from, years);
    expect(validFrom.toISOString()).toBe('2026-01-01T00:00:00.000Z');
    expect(validUntil.toISOString()).toBe(dayjs(from).add(years, 'year').toISOString());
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

