export type ProjectType = 'business-card' | 'mini-site' | 'website';
export type PlanDurationYears = 1 | 2 | 5;

const PRICE_MATRIX_INR: Record<ProjectType, Record<PlanDurationYears, number>> = {
  'business-card': {
    1: 300,
    2: 500,
    5: 1000,
  },
  'mini-site': {
    1: 500,
    2: 800,
    5: 2000,
  },
  website: {
    1: 1000,
    2: 1800,
    5: 3500,
  },
};

export function normalizePlanDurationYears(value: unknown): PlanDurationYears {
  const numeric = typeof value === 'string' ? Number(value) : value;
  if (numeric === 2 || numeric === 5) return numeric;
  return 1;
}

export function getProjectPlanAmountInPaise(projectType: ProjectType, durationYears: PlanDurationYears): number {
  return PRICE_MATRIX_INR[projectType][durationYears] * 100;
}

export function getDurationYearsFromOrderLike(order: {
  notes?: unknown;
  purpose?: string;
}): PlanDurationYears {
  const notes = order.notes as { durationYears?: unknown } | undefined;
  if (notes?.durationYears !== undefined) {
    const fromNotes = normalizePlanDurationYears(notes.durationYears);
    if (fromNotes !== 1 || notes.durationYears === 1 || notes.durationYears === '1') {
      return fromNotes;
    }
  }
  if (typeof order.purpose === 'string' && order.purpose.includes('_2y')) return 2;
  if (typeof order.purpose === 'string' && order.purpose.includes('_5y')) return 5;
  return 1;
}
