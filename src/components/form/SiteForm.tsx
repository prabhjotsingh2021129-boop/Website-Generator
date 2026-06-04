import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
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
import { useForm, Controller, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { siteFormSchema, type SiteFormValues } from '@/schemas/siteFormSchema';
import { useSiteStore } from '@/state/useSiteStore';
import type { SiteConfig } from '@/types/siteConfig';
import { TypeSpecificFields } from './TypeSpecificFields';
import { MediaFields } from './MediaFields';
import { ServicesEditor } from './ServicesEditor';
import { TimingsEditor } from './TimingsEditor';

const STEPS = ['Basic info', 'Contact & location', 'Services', 'Media', 'Theme'];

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
    showPrabhjotCredit: config.showPrabhjotCredit ?? true,
    templateMeta: config.templateMeta ?? {},
  };
}

function formToConfig(values: SiteFormValues, businessType: SiteConfig['businessType'], assets: ReturnType<typeof useSiteStore.getState>['assets']): SiteConfig {
  return {
    ...(values as SiteFormValues),
    businessType,
    logoUrl: assets.find((a) => a.configField === 'logoUrl')?.previewUrl ?? values.logoUrl,
    heroImageUrl:
      assets.find((a) => a.configField === 'heroImageUrl')?.previewUrl ?? values.heroImageUrl,
    galleryImages: values.galleryImages?.filter(Boolean) ?? [],
    social: {
      facebook: values.social?.facebook || undefined,
      instagram: values.social?.instagram || undefined,
      youtube: values.social?.youtube || undefined,
    },
  };
}

export function SiteForm({
  onNotify,
}: {
  onNotify: (message: string, severity: 'success' | 'error') => void;
}) {
  const { config, setConfig, loadSampleData, businessType, assets, addAsset } = useSiteStore();
  const [activeStep, setActiveStep] = useState(0);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const methods = useForm<SiteFormValues>({
    resolver: zodResolver(siteFormSchema),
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
        setConfig(formToConfig(values as SiteFormValues, businessType, assets));
      }, 350);
    });
    return () => {
      sub.unsubscribe();
      clearTimeout(timer);
    };
  }, [watch, businessType, assets, setConfig]);

  const onValid = (data: SiteFormValues) => {
    if (!businessType) return;
    setConfig(formToConfig(data, businessType, assets));
    onNotify('Details saved to preview', 'success');
  };

  if (!config || !businessType) return null;

  return (
    <FormProvider {...methods}>
      <Box
        component="form"
        onSubmit={handleSubmit(onValid)}
        sx={{
          bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
          p: { xs: 3, md: 5 },
          borderRadius: 6,
          border: '1px solid',
          borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)',
          boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
        }}
      >
        <Typography variant="h5" fontWeight={800} gutterBottom sx={{ letterSpacing: '-0.02em', color: 'text.primary' }}>
          Customer & Business Details
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4, lineHeight: 1.6 }}>
          Fill in the business owner&apos;s name, shop name, phone, address, services, and other
          text shown on their website.
        </Typography>
        <Divider sx={{ mb: 4, borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }} />

        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="subtitle1" fontWeight={700} color="primary.main">
            Step {activeStep + 1} of {STEPS.length}
          </Typography>
          <Button
            size="small"
            variant="outlined"
            onClick={() => {
              loadSampleData();
              onNotify('Sample data loaded — edit any field', 'success');
            }}
          >
            Load sample data
          </Button>
        </Stack>

        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{ mb: 2, display: { xs: 'none', sm: 'flex' } }}
        >
          {STEPS.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Tabs
          value={activeStep}
          onChange={(_, v) => setActiveStep(v)}
          variant="scrollable"
          sx={{ mb: 2 }}
        >
          {STEPS.map((label, i) => (
            <Tab key={label} label={label} value={i} />
          ))}
        </Tabs>

        {activeStep === 0 && (
          <Stack spacing={2}>
            <TextField
              label="Business / shop name *"
              {...register('businessName')}
              error={!!errors.businessName}
              helperText={errors.businessName?.message}
              fullWidth
            />
            <TextField
              label="Owner name *"
              {...register('ownerName')}
              error={!!errors.ownerName}
              helperText={errors.ownerName?.message}
              fullWidth
            />
            <TextField label="Tagline / slogan" {...register('tagline')} fullWidth />
            <TextField
              label="About the business *"
              {...register('about')}
              multiline
              rows={4}
              error={!!errors.about}
              helperText={errors.about?.message}
              fullWidth
            />
            <TypeSpecificFields control={control} businessType={businessType} />
          </Stack>
        )}

        {activeStep === 1 && (
          <Stack spacing={2}>
            <TextField
              label="Phone *"
              {...register('phone')}
              error={!!errors.phone}
              helperText={errors.phone?.message}
              fullWidth
            />
            <TextField label="WhatsApp number" {...register('whatsapp')} fullWidth />
            <TextField
              label="Email"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
              fullWidth
            />
            <TextField
              label="Street address *"
              {...register('address')}
              error={!!errors.address}
              helperText={errors.address?.message}
              fullWidth
            />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="City *"
                {...register('city')}
                error={!!errors.city}
                helperText={errors.city?.message}
                fullWidth
              />
              <TextField label="State" {...register('state')} fullWidth />
              <TextField label="Pincode" {...register('pincode')} fullWidth />
            </Stack>
            <TextField label="Google Maps link" {...register('googleMapsLink')} fullWidth />
            <TextField
              label="Map embed URL (iframe src)"
              {...register('mapEmbedUrl')}
              fullWidth
            />
            <TimingsEditor />
          </Stack>
        )}

        {activeStep === 2 && <ServicesEditor />}
        {activeStep === 3 && (
          <MediaFields addAsset={addAsset} assets={assets} register={register} control={control} />
        )}
        {activeStep === 4 && (
          <Stack spacing={2}>
            <TextField
              label="Primary color"
              type="color"
              {...register('primaryColor')}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="Secondary color"
              type="color"
              {...register('secondaryColor')}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
            <TextField label="Facebook URL" {...register('social.facebook')} fullWidth />
            <TextField label="Instagram URL" {...register('social.instagram')} fullWidth />
            <TextField label="YouTube URL" {...register('social.youtube')} fullWidth />
            <Controller
              name="showPrabhjotCredit"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={field.value ?? true}
                      onChange={(e) => field.onChange(e.target.checked)}
                    />
                  }
                  label="Show 'Website by Prabhjot' in footer"
                />
              )}
            />
          </Stack>
        )}

        <Stack direction="row" justifyContent="space-between" sx={{ mt: 5, pt: 3, borderTop: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.08)' }}>
          <Button 
            disabled={activeStep === 0} 
            onClick={() => setActiveStep((s) => s - 1)}
            sx={{ fontWeight: 600, color: 'text.secondary' }}
          >
            Back
          </Button>
          {activeStep < STEPS.length - 1 ? (
            <Button 
              variant="contained" 
              onClick={() => setActiveStep((s) => s + 1)}
              sx={{ px: 4, borderRadius: 8, fontWeight: 700, boxShadow: '0 4px 14px 0 rgba(79, 70, 229, 0.39)' }}
            >
              Next Step
            </Button>
          ) : (
            <Button 
              type="submit" 
              variant="contained"
              sx={{ 
                px: 4, 
                borderRadius: 8, 
                fontWeight: 700, 
                background: 'linear-gradient(45deg, #10b981, #059669)',
                boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.39)',
                '&:hover': { background: 'linear-gradient(45deg, #059669, #047857)' }
              }}
            >
              Save & Preview
            </Button>
          )}
        </Stack>
      </Box>
    </FormProvider>
  );
}
