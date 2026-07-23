import { Stack, TextField } from '@mui/material';
import type { Control, FieldErrors, UseFormRegister } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';
import type { BusinessTypeId } from '@/types/siteConfig';
import { TypeSpecificFields } from '../TypeSpecificFields';

export function BusinessDetailsFields({
  register,
  errors,
  control,
  businessType,
  showTagline = true,
  showAbout = true,
  showTypeSpecific = true,
}: {
  register: UseFormRegister<SiteFormValues>;
  errors: FieldErrors<SiteFormValues>;
  control: Control<SiteFormValues>;
  businessType: BusinessTypeId;
  showTagline?: boolean;
  showAbout?: boolean;
  showTypeSpecific?: boolean;
}) {
  return (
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
      {showTagline && <TextField label="Tagline / slogan" {...register('tagline')} fullWidth />}
      {showAbout && (
        <TextField
          label="About the business *"
          {...register('about')}
          multiline
          rows={4}
          error={!!errors.about}
          helperText={errors.about?.message}
          fullWidth
        />
      )}
      {showTypeSpecific && <TypeSpecificFields control={control} businessType={businessType} />}
    </Stack>
  );
}
