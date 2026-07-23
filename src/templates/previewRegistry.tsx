import { lazy, Suspense, type ComponentType } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import type { BusinessTypeId, SiteConfig } from '@/types/siteConfig';
import type { ProjectType } from '@/types/project';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { SiteConfigProvider } from '@templates/_shared/context/SiteConfigContext';
import { createSiteTheme } from '@templates/_shared/theme/createSiteTheme';

const templateLoaders: Record<BusinessTypeId, () => Promise<{ default: ComponentType }>> = {
  chemist: () => import('@templates/chemist/src/App'),
  salon: () => import('@templates/salon/src/App'),
  doctor: () => import('@templates/doctor/src/App'),
  dentist: () => import('@templates/dentist/src/App'),
  laboratory: () => import('@templates/laboratory/src/App'),
  departmental_store: () => import('@templates/departmental_store/src/App'),
  shoes_store: () => import('@templates/shoes_store/src/App'),
  beauty_salon: () => import('@templates/beauty_salon/src/App'),
  appliances_store: () => import('@templates/appliances_store/src/App'),
};

const LazyTemplates: Partial<Record<BusinessTypeId, ReturnType<typeof lazy>>> = {};
const projectTemplateMap: Record<ProjectType, BusinessTypeId> = {
  'business-card': 'salon',
  'mini-site': 'salon',
  website: 'salon',
};
const businessCardTemplateLoaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  'classic-card': () => import('@templates/business-card/classic/src/App'),
  'modern-card': () => import('@templates/business-card/modern/src/App'),
  'minimal-card': () => import('@templates/business-card/minimal/src/App'),
  'creative-card': () => import('@templates/business-card/creative/src/App'),
  'luxury-card': () => import('@templates/business-card/luxury/src/App'),
  'cyber-card': () => import('@templates/business-card/cyber/src/App'),
  'emerald-card': () => import('@templates/business-card/emerald/src/App'),
  'sunset-card': () => import('@templates/business-card/sunset/src/App'),
};
const miniSiteTemplateLoaders: Record<string, () => Promise<{ default: ComponentType }>> = {
  'starter-mini': () => import('@templates/mini-site/starter/src/App'),
  'showcase-mini': () => import('@templates/mini-site/showcase/src/App'),
  'corporate-mini': () => import('@templates/mini-site/corporate/src/App'),
  'creative-mini': () => import('@templates/mini-site/creative/src/App'),
  'luxury-mini': () => import('@templates/mini-site/luxury/src/App'),
  'health-mini': () => import('@templates/mini-site/health/src/App'),
  'fitness-mini': () => import('@templates/mini-site/fitness/src/App'),
  'restaurant-mini': () => import('@templates/mini-site/restaurant/src/App'),
};
const defaultTemplateByProjectType: Partial<Record<ProjectType, string>> = {
  'business-card': 'classic-card',
  'mini-site': 'starter-mini',
};
const projectLazyTemplates: Record<string, ReturnType<typeof lazy>> = {};

function getLazyTemplate(type: BusinessTypeId) {
  if (!LazyTemplates[type]) {
    const loader = templateLoaders[type];
    if (!loader) return null;
    LazyTemplates[type] = lazy(loader);
  }
  return LazyTemplates[type]!;
}

/** Preview runs inside the generator's Router — templates must not nest another BrowserRouter */
export function TemplatePreview({ config }: { config: SiteConfig }) {
  const type = config.businessType;
  const fallbackFromProjectType = config.projectType
    ? projectTemplateMap[config.projectType]
    : undefined;
  const resolvedType = type ?? fallbackFromProjectType ?? 'salon';
  const explicitTemplateId =
    typeof config.templateMeta?.selectedTemplateId === 'string'
      ? config.templateMeta.selectedTemplateId
      : '';
  const selectedTemplateId =
    explicitTemplateId || (config.projectType ? defaultTemplateByProjectType[config.projectType] ?? '' : '');
  let LazyApp: ReturnType<typeof lazy> | null = null;

  if (config.projectType === 'business-card' && businessCardTemplateLoaders[selectedTemplateId]) {
    const key = `${config.projectType}:${selectedTemplateId}`;
    if (!projectLazyTemplates[key]) {
      projectLazyTemplates[key] = lazy(businessCardTemplateLoaders[selectedTemplateId]);
    }
    LazyApp = projectLazyTemplates[key];
  } else if (config.projectType === 'mini-site' && miniSiteTemplateLoaders[selectedTemplateId]) {
    const key = `${config.projectType}:${selectedTemplateId}`;
    if (!projectLazyTemplates[key]) {
      projectLazyTemplates[key] = lazy(miniSiteTemplateLoaders[selectedTemplateId]);
    }
    LazyApp = projectLazyTemplates[key];
  } else {
    LazyApp = getLazyTemplate(resolvedType);
  }

  if (!LazyApp) {
    return (
      <Box p={4}>
        <Typography color="error">
          No template registered for &quot;{type}&quot;. Select a valid business type.
        </Typography>
      </Box>
    );
  }

  const theme = createSiteTheme(config);

  return (
    <SiteConfigProvider config={config}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Suspense
          fallback={
            <Box display="flex" justifyContent="center" p={4}>
              <CircularProgress />
            </Box>
          }
        >
          <LazyApp />
        </Suspense>
      </ThemeProvider>
    </SiteConfigProvider>
  );
}
