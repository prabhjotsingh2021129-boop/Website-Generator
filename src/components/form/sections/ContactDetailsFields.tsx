import { Stack, TextField } from '@mui/material';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';
import { TimingsEditor } from '../TimingsEditor';

export function ContactDetailsFields({
  register,
  errors,
  showMaps = true,
  showTimings = true,
}: {
  register: UseFormRegister<SiteFormValues>;
  errors: FieldErrors<SiteFormValues>;
  showMaps?: boolean;
  showTimings?: boolean;
}) {
  return (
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
      {showMaps && (
        <>
          <TextField label="Google Maps link" {...register('googleMapsLink')} fullWidth />
          <TextField label="Map embed URL (iframe src)" {...register('mapEmbedUrl')} fullWidth />
        </>
      )}
      {showTimings && <TimingsEditor />}
    </Stack>
  );
}
