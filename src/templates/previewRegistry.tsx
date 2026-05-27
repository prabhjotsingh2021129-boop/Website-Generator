import { lazy, Suspense, type ComponentType } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import type { BusinessTypeId, SiteConfig } from '@/types/siteConfig';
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
  const LazyApp = getLazyTemplate(type);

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
