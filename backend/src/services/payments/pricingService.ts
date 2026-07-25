import { PricingConfigModel } from '../../models/PricingConfig.js';

export type ProjectType = 'business-card' | 'mini-site' | 'website';
export type PlanDurationYears = 1 | 2 | 5;

export type PriceMatrixInr = Record<ProjectType, Record<PlanDurationYears, number>>;

const DEFAULT_PRICE_MATRIX_INR: PriceMatrixInr = {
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

const PROJECT_TYPES: ProjectType[] = ['business-card', 'mini-site', 'website'];
const PLAN_DURATIONS: PlanDurationYears[] = [1, 2, 5];

function cloneDefaultMatrix(): PriceMatrixInr {
  return JSON.parse(JSON.stringify(DEFAULT_PRICE_MATRIX_INR)) as PriceMatrixInr;
}

function toSafePositiveInt(value: unknown, fallback: number): number {
  const n = typeof value === 'string' ? Number(value) : value;
  if (typeof n !== 'number' || !Number.isFinite(n)) return fallback;
  const int = Math.floor(n);
  if (int < 1) return fallback;
  return int;
}

export function normalizePriceMatrixInr(input: unknown): PriceMatrixInr {
  const base = cloneDefaultMatrix();
  const raw = input as Partial<Record<ProjectType, Partial<Record<PlanDurationYears, unknown>>>> | undefined;
  if (!raw || typeof raw !== 'object') return base;

  for (const projectType of PROJECT_TYPES) {
    const row = raw[projectType];
    if (!row || typeof row !== 'object') continue;
    for (const duration of PLAN_DURATIONS) {
      base[projectType][duration] = toSafePositiveInt(row[duration], base[projectType][duration]);
    }
  }

  return base;
}

export async function getProjectPlanPriceMatrixInr(): Promise<PriceMatrixInr> {
  const doc = await PricingConfigModel.findOne({ key: 'default' }).select('matrixInr').lean();
  return normalizePriceMatrixInr(doc?.matrixInr);
}

export async function setProjectPlanPriceMatrixInr(matrixInr: PriceMatrixInr): Promise<PriceMatrixInr> {
  const normalized = normalizePriceMatrixInr(matrixInr);
  await PricingConfigModel.updateOne(
    { key: 'default' },
    {
      $set: {
        matrixInr: normalized,
      },
    },
    { upsert: true },
  );
  return normalized;
}

export function normalizePlanDurationYears(value: unknown): PlanDurationYears {
  const numeric = typeof value === 'string' ? Number(value) : value;
  if (numeric === 2 || numeric === 5) return numeric;
  return 1;
}

export async function getProjectPlanAmountInPaise(
  projectType: ProjectType,
  durationYears: PlanDurationYears,
): Promise<number> {
  const matrix = await getProjectPlanPriceMatrixInr();
  return matrix[projectType][durationYears] * 100;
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
