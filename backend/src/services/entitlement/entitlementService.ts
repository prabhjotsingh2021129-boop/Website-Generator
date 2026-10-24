import dayjs from 'dayjs';
import { EntitlementModel } from '../../models/Entitlement.js';
import { OrderModel } from '../../models/Order.js';
import { normalizePlanDurationYears, type PlanDurationYears } from '../payments/pricingService.js';
import { getDurationYearsFromOrderLike } from '../payments/pricingService.js';

// Preserve the historical identifier so existing purchased plans remain compatible.
const ENTITLEMENT_POLICIES: Record<string, { entitlementType: string }> = {
  website: { entitlementType: 'source_download_access' },
  'mini-site': { entitlementType: 'source_download_access' },
  'business-card': { entitlementType: 'source_download_access' },
};

export function getEntitlementPolicy(projectType?: string) {
  return ENTITLEMENT_POLICIES[projectType ?? 'website'] ?? ENTITLEMENT_POLICIES.website;
}

export function computeEntitlementWindow(fromDate: Date, years: PlanDurationYears = 1) {
  const validFrom = dayjs(fromDate);
  const validUntil = validFrom.add(years, 'year');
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
  durationYears,
}: {
  userId: string;
  projectId: string;
  orderId: string;
  paidAt: Date;
  projectType?: string;
  durationYears?: number;
}) {
  const policy = getEntitlementPolicy(projectType);
  const normalizedDurationYears = normalizePlanDurationYears(durationYears);
  const { validFrom, validUntil } = computeEntitlementWindow(paidAt, normalizedDurationYears);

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

  // Auto-heal older rows that were created with 90-day fallback due to duration parsing mismatch.
  if (entitlement.orderId) {
    const order = await OrderModel.findById(entitlement.orderId).select('purpose notes');
    if (order) {
      const years = getDurationYearsFromOrderLike(order);
      const correctedValidUntil = dayjs(entitlement.validFrom).add(years, 'year').toDate();
      const driftDays = Math.abs(dayjs(correctedValidUntil).diff(dayjs(entitlement.validUntil), 'day'));
      if (driftDays > 2) {
        entitlement.validUntil = correctedValidUntil;
      }
    }
  }

  const status = getEntitlementStatus(entitlement.validUntil, entitlement.status);
  if (status !== entitlement.status) {
    entitlement.status = status as 'active' | 'expired' | 'revoked';
  }
  if (entitlement.isModified()) await entitlement.save();
  return entitlement;
}

export async function requireActiveEntitlement(userId: string, projectId: string) {
  const entitlement = await getLatestEntitlement(userId, projectId);
  if (!entitlement || entitlement.status !== 'active') {
    return { allowed: false, entitlement };
  }
  return { allowed: true, entitlement };
}

