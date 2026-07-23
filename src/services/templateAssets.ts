import type { BusinessTypeId } from '@/types/siteConfig';
import type { SiteConfig } from '@/types/siteConfig';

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
const businessCardClassicFiles = import.meta.glob('../templates/business-card/classic/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;
const businessCardModernFiles = import.meta.glob('../templates/business-card/modern/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;
const miniSiteStarterFiles = import.meta.glob('../templates/mini-site/starter/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;
const miniSiteShowcaseFiles = import.meta.glob('../templates/mini-site/showcase/**/*', {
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
const PROJECT_TEMPLATE_FILE_MAP: Record<string, Record<string, string>> = {
  'business-card:classic-card': businessCardClassicFiles,
  'business-card:modern-card': businessCardModernFiles,
  'mini-site:starter-mini': miniSiteStarterFiles,
  'mini-site:showcase-mini': miniSiteShowcaseFiles,
};
const PROJECT_TEMPLATE_ROOT_MAP: Record<string, string> = {
  'business-card:classic-card': 'business-card/classic',
  'business-card:modern-card': 'business-card/modern',
  'mini-site:starter-mini': 'mini-site/starter',
  'mini-site:showcase-mini': 'mini-site/showcase',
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

function getTemplateKeyForConfig(config: SiteConfig): string | null {
  const selectedTemplateId =
    typeof config.templateMeta?.selectedTemplateId === 'string'
      ? config.templateMeta.selectedTemplateId
      : '';
  const projectType = config.projectType ?? 'website';
  if (!selectedTemplateId || projectType === 'website') return null;
  return `${projectType}:${selectedTemplateId}`;
}

export function getTemplateFilesForConfig(config: SiteConfig): {
  files: Record<string, string>;
  templateRoot: string;
} {
  const projectTemplateKey = getTemplateKeyForConfig(config);
  if (projectTemplateKey) {
    const files = PROJECT_TEMPLATE_FILE_MAP[projectTemplateKey];
    const templateRoot = PROJECT_TEMPLATE_ROOT_MAP[projectTemplateKey];
    if (files && templateRoot && Object.keys(files).length > 0) {
      return { files, templateRoot };
    }
  }

  return {
    files: getTemplateSourceFiles(config.businessType),
    templateRoot: config.businessType,
  };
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

export function globPathToZipPathByTemplateRoot(globKey: string, templateRoot: string): string | null {
  const sharedMarker = '/templates/_shared/';
  const templateMarker = `/templates/${templateRoot}/`;

  if (globKey.includes(sharedMarker)) {
    const rel = globKey.split(sharedMarker)[1];
    return `src/shared/${rel}`;
  }
  if (globKey.includes(templateMarker)) {
    return globKey.split(templateMarker)[1] ?? null;
  }
  return null;
}
