import dayjs from 'dayjs';
import { EntitlementModel } from '../../models/Entitlement.js';

const ENTITLEMENT_POLICIES: Record<string, { days: number; entitlementType: string }> = {
  website: { days: 90, entitlementType: 'source_download_access' },
  'mini-site': { days: 90, entitlementType: 'source_download_access' },
  'business-card': { days: 90, entitlementType: 'source_download_access' },
};

export function getEntitlementPolicy(projectType?: string) {
  return ENTITLEMENT_POLICIES[projectType ?? 'website'] ?? ENTITLEMENT_POLICIES.website;
}

export function computeEntitlementWindow(fromDate: Date, days = 90) {
  const validFrom = dayjs(fromDate);
  const validUntil = validFrom.add(days, 'day');
  return { validFrom: validFrom.toDate(), validUntil: validUntil.toDate() };
}

export function getEntitlementStatus(validUntil: Date, explicitStatus?: string) {
  if (explicitStatus === 'revoked') return 'revoked';
  if (dayjs(validUntil).isBefore(dayjs())) return 'expired';
  return explicitStatus === 'expired' ? 'expired' : 'active';
}

export async function createOrRefreshEntitlement({
  userId,
  projectId,
  orderId,
  paidAt,
  projectType,
}: {
  userId: string;
  projectId: string;
  orderId: string;
  paidAt: Date;
  projectType?: string;
}) {
  const policy = getEntitlementPolicy(projectType);
  const { validFrom, validUntil } = computeEntitlementWindow(paidAt, policy.days);

  await EntitlementModel.updateMany(
    { userId, projectId, status: 'active' },
    { $set: { status: 'expired' } },
  );

  return EntitlementModel.create({
    userId,
    projectId,
    orderId,
    type: policy.entitlementType,
    validFrom,
    validUntil,
    status: 'active',
    downloadLimit: null,
  });
}

export async function getLatestEntitlement(userId: string, projectId: string) {
  const entitlement = await EntitlementModel.findOne({ userId, projectId }).sort({ validUntil: -1 });
  if (!entitlement) return null;
  const status = getEntitlementStatus(entitlement.validUntil, entitlement.status);
  if (status !== entitlement.status) {
    entitlement.status = status as 'active' | 'expired' | 'revoked';
    await entitlement.save();
  }
  return entitlement;
}

export async function requireActiveEntitlement(userId: string, projectId: string) {
  const entitlement = await getLatestEntitlement(userId, projectId);
  if (!entitlement || entitlement.status !== 'active') {
    return { allowed: false, entitlement };
  }
  return { allowed: true, entitlement };
}

