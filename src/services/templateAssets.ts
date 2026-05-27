import type { BusinessTypeId } from '@/types/siteConfig';

/** Eager raw imports of all template + shared source files for ZIP assembly */
const sharedFiles = import.meta.glob('../templates/_shared/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const chemistFiles = import.meta.glob('../templates/chemist/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const salonFiles = import.meta.glob('../templates/salon/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const doctorFiles = import.meta.glob('../templates/doctor/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const dentistFiles = import.meta.glob('../templates/dentist/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const laboratoryFiles = import.meta.glob('../templates/laboratory/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const departmentalStoreFiles = import.meta.glob('../templates/departmental_store/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const shoesStoreFiles = import.meta.glob('../templates/shoes_store/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const beautySalonFiles = import.meta.glob('../templates/beauty_salon/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const appliancesStoreFiles = import.meta.glob('../templates/appliances_store/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const TEMPLATE_FILE_MAP: Record<BusinessTypeId, Record<string, string>> = {
  chemist: chemistFiles,
  salon: salonFiles,
  doctor: doctorFiles,
  dentist: dentistFiles,
  laboratory: laboratoryFiles,
  departmental_store: departmentalStoreFiles,
  shoes_store: shoesStoreFiles,
  beauty_salon: beautySalonFiles,
  appliances_store: appliancesStoreFiles,
};

export function getTemplateSourceFiles(type: BusinessTypeId): Record<string, string> {
  const files = TEMPLATE_FILE_MAP[type];
  if (!files || Object.keys(files).length === 0) {
    throw new Error(`No template files found for business type: ${type}`);
  }
  return files;
}

export function getSharedSourceFiles(): Record<string, string> {
  return sharedFiles;
}

/** Normalize glob path to zip-relative path inside project root */
export function globPathToZipPath(globKey: string, businessType: BusinessTypeId): string | null {
  const sharedMarker = '/templates/_shared/';
  const templateMarker = `/templates/${businessType}/`;

  if (globKey.includes(sharedMarker)) {
    const rel = globKey.split(sharedMarker)[1];
    return `src/shared/${rel}`;
  }
  if (globKey.includes(templateMarker)) {
    return globKey.split(templateMarker)[1] ?? null;
  }
  return null;
}
