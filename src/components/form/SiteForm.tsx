import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  LinearProgress,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ContactPhoneOutlinedIcon from '@mui/icons-material/ContactPhoneOutlined';
import ConstructionOutlinedIcon from '@mui/icons-material/ConstructionOutlined';
import PermMediaOutlinedIcon from '@mui/icons-material/PermMediaOutlined';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useForm, Controller, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getSiteFormSchema, type SiteFormValues } from '@/schemas/siteFormSchema';
import { useSiteStore } from '@/state/useSiteStore';
import type { SiteConfig } from '@/types/siteConfig';
import { MediaFields } from './MediaFields';
import { ServicesEditor } from './ServicesEditor';
import { BusinessDetailsFields } from './sections/BusinessDetailsFields';
import { ContactDetailsFields } from './sections/ContactDetailsFields';
import { getFormLayoutConfig } from './formLayoutRegistry';
import { TemplateMetaFields } from './templateMetaSections/TemplateMetaFields';

const DEFAULT_SERVICE_DESCRIPTION = 'Professional digital service designed to help your business grow.';

function configToForm(config: SiteConfig): SiteFormValues {
  return {
    ...config,
    email: config.email ?? '',
    googleMapsLink: config.googleMapsLink ?? '',
    social: {
      facebook: config.social?.facebook ?? '',
      instagram: config.social?.instagram ?? '',
      youtube: config.social?.youtube ?? '',
    },
    services: (config.services ?? []).map((service) => ({
      ...service,
      description: service.description || DEFAULT_SERVICE_DESCRIPTION,
    })),
    showPrabhjotCredit: config.showPrabhjotCredit ?? true,
    templateMeta: config.templateMeta ?? {},
  };
}

function formToConfig(
  values: SiteFormValues,
  businessType: SiteConfig['businessType'],
  assets: ReturnType<typeof useSiteStore.getState>['assets'],
  existingConfig?: SiteConfig | null,
): SiteConfig {
  const assetLogo = assets.find((a) => a.configField === 'logoUrl')?.previewUrl;
  const assetHero = assets.find((a) => a.configField === 'heroImageUrl')?.previewUrl;
  const normalizedGallery = values.galleryImages?.filter(Boolean) ?? [];
  return {
    ...(values as SiteFormValues),
    businessType,
    logoUrl: assetLogo ?? values.logoUrl ?? existingConfig?.logoUrl,
    heroImageUrl: assetHero ?? values.heroImageUrl ?? existingConfig?.heroImageUrl,
    galleryImages:
      normalizedGallery.length > 0
        ? normalizedGallery
        : (existingConfig?.galleryImages?.filter(Boolean) ?? []),
    social: {
      facebook: values.social?.facebook || undefined,
      instagram: values.social?.instagram || undefined,
      youtube: values.social?.youtube || undefined,
    },
  };
}

const STEP_ICONS: Record<string, React.ReactElement> = {
  business: <InfoOutlinedIcon fontSize="small" />,
  contact: <ContactPhoneOutlinedIcon fontSize="small" />,
  templateMeta: <ConstructionOutlinedIcon fontSize="small" />,
  services: <ConstructionOutlinedIcon fontSize="small" />,
  media: <PermMediaOutlinedIcon fontSize="small" />,
  theme: <PaletteOutlinedIcon fontSize="small" />,
};

export function SiteForm({
  onNotify,
}: {
  onNotify: (message: string, severity: 'success' | 'error') => void;
}) {
  const { config, setConfig, loadSampleData, businessType, assets, addAsset, removeAsset } = useSiteStore();
  const [activeStep, setActiveStep] = useState(0);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const projectType = config?.projectType ?? 'website';
  const selectedTemplateId =
    typeof config?.templateMeta?.selectedTemplateId === 'string'
      ? config.templateMeta.selectedTemplateId
      : undefined;
  const layout = useMemo(() => getFormLayoutConfig(projectType), [projectType]);
  const activeSchema = useMemo(() => getSiteFormSchema(projectType), [projectType]);

  const methods = useForm<SiteFormValues>({
    resolver: zodResolver(activeSchema),
    defaultValues: config ? configToForm(config) : undefined,
    values: config ? configToForm(config) : undefined,
    mode: 'onBlur',
  });

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = methods;

  // Debounced live preview — avoids reset/setConfig infinite loop
  useEffect(() => {
    if (!businessType) return;
    let timer: ReturnType<typeof setTimeout>;
    const sub = watch((values) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setConfig(formToConfig(values as SiteFormValues, businessType, assets, config));
      }, 350);
    });
    return () => {
      sub.unsubscribe();
      clearTimeout(timer);
    };
  }, [watch, businessType, assets, setConfig, config]);

  useEffect(() => {
    if (activeStep <= layout.steps.length - 1) return;
    setActiveStep(0);
  }, [activeStep, layout.steps.length]);

  const onValid = (data: SiteFormValues) => {
    if (!businessType) return;
    setConfig(formToConfig(data, businessType, assets, config));
    onNotify('Details saved to preview', 'success');
  };

  const progressPercent = Math.round(((activeStep + 1) / layout.steps.length) * 100);

  if (!config || !businessType) return null;

  return (
    <FormProvider {...methods}>
      <Paper
        component="form"
        onSubmit={handleSubmit(onValid)}
        elevation={0}
        sx={{
          bgcolor: isDark ? 'rgba(15, 23, 42, 0.65)' : '#ffffff',
          backdropFilter: 'blur(16px)',
          p: { xs: 2.5, sm: 4, md: 4.5 },
          borderRadius: { xs: 4, sm: 6 },
          border: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
          boxShadow: isDark
            ? '0 20px 40px -15px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)'
            : '0 20px 40px -15px rgba(0,0,0,0.05), 0 4px 6px -4px rgba(0,0,0,0.02)',
        }}
      >
        {/* Form Title & Top Action Bar */}
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} gap={2} mb={2.5}>
          <Box>
            <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: '-0.02em', color: 'text.primary', fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
              Configure Site Content
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
              Customize your customer details, contact channels & design theme.
            </Typography>
          </Box>

          <Button
            size="small"
            variant="outlined"
            startIcon={<AutoFixHighIcon sx={{ fontSize: '16px !important' }} />}
            onClick={() => {
              loadSampleData();
              onNotify('Sample demo data loaded into form!', 'success');
            }}
            sx={{
              borderRadius: '999px',
              px: 2,
              py: 0.6,
              fontWeight: 700,
              fontSize: '0.8rem',
              borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(79,70,229,0.3)',
              color: isDark ? '#a5b4fc' : '#4f46e5',
              '&:hover': {
                bgcolor: isDark ? 'rgba(79,70,229,0.2)' : 'rgba(79,70,229,0.06)',
                borderColor: '#4f46e5',
              },
            }}
          >
            Load Sample Data
          </Button>
        </Stack>

        {/* Step Progress Tracker */}
        <Box sx={{ mb: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="caption" fontWeight={700} color="primary.main" sx={{ letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Step {activeStep + 1} of {layout.steps.length}: {layout.steps[activeStep]?.label}
            </Typography>
            <Chip
              label={`${progressPercent}% Complete`}
              size="small"
              sx={{
                height: 20,
                fontSize: '0.68rem',
                fontWeight: 800,
                bgcolor: isDark ? 'rgba(79,70,229,0.2)' : 'rgba(79,70,229,0.1)',
                color: 'primary.main',
              }}
            />
          </Stack>
          <LinearProgress
            variant="determinate"
            value={progressPercent}
            sx={{
              height: 6,
              borderRadius: 3,
              bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 3,
                background: 'linear-gradient(90deg, #4f46e5, #ec4899)',
              },
            }}
          />
        </Box>

        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{ mb: 3, display: { xs: 'none', md: 'flex' } }}
        >
          {layout.steps.map((step) => (
            <Step key={step.id}>
              <StepLabel>{step.label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {/* Sleek Icon Tabs */}
        <Tabs
          value={activeStep}
          onChange={(_, v) => setActiveStep(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            mb: 3.5,
            minHeight: 44,
            borderBottom: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
            '& .MuiTab-root': {
              minHeight: 44,
              py: 1,
              px: 2,
              mr: 1,
              borderRadius: '12px 12px 0 0',
              fontWeight: 700,
              fontSize: '0.85rem',
              textTransform: 'none',
              color: isDark ? 'rgba(255,255,255,0.6)' : 'text.secondary',
              transition: 'all 0.2s ease',
              '&.Mui-selected': {
                color: 'primary.main',
                bgcolor: isDark ? 'rgba(79,70,229,0.12)' : 'rgba(79,70,229,0.06)',
              },
            },
            '& .MuiTabs-indicator': {
              height: 3,
              borderRadius: '3px 3px 0 0',
              background: 'linear-gradient(90deg, #4f46e5, #ec4899)',
            },
          }}
        >
          {layout.steps.map((step, i) => (
            <Tab
              key={step.id}
              label={step.label}
              value={i}
              icon={STEP_ICONS[step.id] ?? <InfoOutlinedIcon fontSize="small" />}
              iconPosition="start"
            />
          ))}
        </Tabs>

        {/* Tab Content Panels */}
        <Box sx={{ minHeight: 280 }}>
          {layout.steps[activeStep]?.id === 'business' && (
            <BusinessDetailsFields
              register={register}
              errors={errors}
              control={control}
              businessType={businessType}
              showTagline={layout.show.tagline}
              showAbout={layout.show.about}
              showTypeSpecific={projectType === 'website'}
            />
          )}

          {layout.steps[activeStep]?.id === 'contact' && (
            <ContactDetailsFields
              register={register}
              errors={errors}
              showMaps={layout.show.maps}
              showTimings={layout.show.timings}
            />
          )}

          {layout.steps[activeStep]?.id === 'services' && layout.show.services && <ServicesEditor />}
          {layout.steps[activeStep]?.id === 'templateMeta' && (
            <TemplateMetaFields projectType={projectType} selectedTemplateId={selectedTemplateId} />
          )}
          {layout.steps[activeStep]?.id === 'media' && layout.show.media && (
            <MediaFields
              addAsset={addAsset}
              removeAsset={removeAsset}
              assets={assets}
              control={control}
              showLogo={projectType !== 'business-card'}
              showGallery={projectType !== 'business-card'}
              projectType={projectType}
            />
          )}
          {layout.steps[activeStep]?.id === 'theme' && (
            <Stack spacing={2.5}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <TextField
                  label="Primary Accent Color"
                  type="color"
                  {...register('primaryColor')}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
                <TextField
                  label="Secondary Accent Color"
                  type="color"
                  {...register('secondaryColor')}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                />
              </Stack>

              {layout.show.social && (
                <Stack spacing={2}>
                  <Typography variant="subtitle2" fontWeight={700} color="text.secondary">
                    Social Media Profiles
                  </Typography>
                  <TextField label="Facebook Profile URL" {...register('social.facebook')} fullWidth placeholder="https://facebook.com/..." />
                  <TextField label="Instagram Profile URL" {...register('social.instagram')} fullWidth placeholder="https://instagram.com/..." />
                  <TextField label="YouTube Channel URL" {...register('social.youtube')} fullWidth placeholder="https://youtube.com/..." />
                </Stack>
              )}

              <Divider sx={{ borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)' }} />

              <Controller
                name="showPrabhjotCredit"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={field.value ?? true}
                        onChange={(e) => field.onChange(e.target.checked)}
                        color="primary"
                      />
                    }
                    label={
                      <Typography variant="body2" fontWeight={600}>
                        Display &apos;Website by Prabhjot&apos; credit badge in footer
                      </Typography>
                    }
                  />
                )}
              />
            </Stack>
          )}
        </Box>

        {/* Step Navigation Bar */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            mt: 4,
            pt: 3,
            borderTop: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
          }}
        >
          <Button
            disabled={activeStep === 0}
            onClick={() => setActiveStep((s) => s - 1)}
            startIcon={<ArrowBackIcon />}
            sx={{ fontWeight: 700, color: 'text.secondary', px: 2 }}
          >
            Back
          </Button>

          {activeStep < layout.steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={() => setActiveStep((s) => s + 1)}
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 3.5,
                py: 1,
                borderRadius: '999px',
                fontWeight: 700,
                background: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
                boxShadow: '0 4px 14px 0 rgba(79, 70, 229, 0.35)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #4338ca 0%, #4f46e5 100%)',
                },
              }}
            >
              Next Step
            </Button>
          ) : (
            <Button
              type="submit"
              variant="contained"
              startIcon={<CheckCircleIcon />}
              sx={{
                px: 4,
                py: 1.1,
                borderRadius: '999px',
                fontWeight: 800,
                fontSize: '0.95rem',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.35)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                },
              }}
            >
              Save & Preview
            </Button>
          )}
        </Stack>
      </Paper>
    </FormProvider>
  );
}

