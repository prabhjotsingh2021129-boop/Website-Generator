import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getEntitlement } from '@/services/api/billingApi';
import { pollUntilEntitlementActive } from './pollEntitlement';

vi.mock('@/services/api/billingApi', () => ({ getEntitlement: vi.fn() }));

describe('publishing entitlement polling', () => {
  beforeEach(() => vi.clearAllMocks());

  it('returns once publishing access activates', async () => {
    const active = {
      status: 'active',
      canPublish: true,
      daysLeft: 365,
      validUntil: '2027-01-01',
    } as const;
    vi.mocked(getEntitlement).mockResolvedValueOnce(null).mockResolvedValueOnce(active);
    await expect(pollUntilEntitlementActive('project-1', { intervalMs: 0 })).resolves.toEqual(
      active,
    );
    expect(getEntitlement).toHaveBeenCalledTimes(2);
  });

  it('does not accept revoked access', async () => {
    vi.mocked(getEntitlement).mockResolvedValue({
      status: 'revoked',
      canPublish: false,
      daysLeft: 0,
      validUntil: '2027-01-01',
    });
    await expect(
      pollUntilEntitlementActive('project-1', { intervalMs: 0, maxAttempts: 1 }),
    ).rejects.toThrow('retry publishing');
  });
});
