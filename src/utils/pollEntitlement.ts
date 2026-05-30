import { getEntitlement, type EntitlementInfo } from '@/services/api/billingApi';

const DEFAULT_ATTEMPTS = 12;
const INTERVAL_MS = 1500;

export async function pollUntilEntitlementActive(
  projectId: string,
  options?: { maxAttempts?: number; intervalMs?: number },
): Promise<EntitlementInfo> {
  const maxAttempts = options?.maxAttempts ?? DEFAULT_ATTEMPTS;
  const intervalMs = options?.intervalMs ?? INTERVAL_MS;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const entitlement = await getEntitlement(projectId);
    if (entitlement?.status === 'active' && entitlement.canDownload) {
      return entitlement;
    }
    await new Promise((r) => setTimeout(r, intervalMs));
  }

  throw new Error(
    'Payment received but access is still activating. Wait a few seconds and tap Retry download.',
  );
}
