import { InputAdornment, Stack, TextField } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import MapIcon from '@mui/icons-material/Map';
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
    <Stack spacing={2.5}>
      <TextField
        label="Phone Number *"
        placeholder="+91 98765 43210"
        {...register('phone')}
        error={!!errors.phone}
        helperText={errors.phone?.message}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <PhoneIcon fontSize="small" sx={{ color: 'primary.main' }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        label="WhatsApp Number"
        placeholder="+91 98765 43210"
        {...register('whatsapp')}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <WhatsAppIcon fontSize="small" sx={{ color: '#25D366' }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        label="Email Address"
        placeholder="owner@hometech.com"
        {...register('email')}
        error={!!errors.email}
        helperText={errors.email?.message}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <EmailIcon fontSize="small" sx={{ color: 'primary.main' }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        label="Street Address *"
        placeholder="123 Main Market Road"
        {...register('address')}
        error={!!errors.address}
        helperText={errors.address?.message}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <LocationOnIcon fontSize="small" sx={{ color: '#ef4444' }} />
            </InputAdornment>
          ),
        }}
      />

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <TextField
          label="City *"
          placeholder="Ludhiana"
          {...register('city')}
          error={!!errors.city}
          helperText={errors.city?.message}
          fullWidth
        />
        <TextField label="State" placeholder="Punjab" {...register('state')} fullWidth />
        <TextField label="Pincode" placeholder="141001" {...register('pincode')} fullWidth />
      </Stack>

      {showMaps && (
        <>
          <TextField
            label="Google Maps Link"
            placeholder="https://maps.google.com/..."
            {...register('googleMapsLink')}
            error={!!errors.googleMapsLink}
            helperText={errors.googleMapsLink?.message}
            fullWidth
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MapIcon fontSize="small" sx={{ color: 'primary.main' }} />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            label="Map Embed URL (iframe src)"
            placeholder="https://www.google.com/maps/embed?..."
            {...register('mapEmbedUrl')}
            error={!!errors.mapEmbedUrl}
            helperText={errors.mapEmbedUrl?.message}
            fullWidth
          />
        </>
      )}

      {showTimings && <TimingsEditor />}
    </Stack>
  );
}

