import { InputAdornment, Stack, TextField } from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import PersonIcon from '@mui/icons-material/Person';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import DescriptionIcon from '@mui/icons-material/Description';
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
    <Stack spacing={2.5}>
      <TextField
        label="Business / Shop Name *"
        placeholder="e.g. HomeTech Appliances"
        {...register('businessName')}
        error={!!errors.businessName}
        helperText={errors.businessName?.message}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <StorefrontIcon fontSize="small" sx={{ color: 'primary.main' }} />
            </InputAdornment>
          ),
        }}
      />

      <TextField
        label="Owner / Contact Name *"
        placeholder="e.g. Anil Verma"
        {...register('ownerName')}
        error={!!errors.ownerName}
        helperText={errors.ownerName?.message}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <PersonIcon fontSize="small" sx={{ color: 'primary.main' }} />
            </InputAdornment>
          ),
        }}
      />

      {showTagline && (
        <TextField
          label="Tagline / Slogan"
          placeholder="e.g. Premium Electronics & Fast Installation"
          {...register('tagline')}
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FormatQuoteIcon fontSize="small" sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
        />
      )}

      {showAbout && (
        <TextField
          label="About the Business *"
          placeholder="Authorized dealer for TVs, refrigerators, ACs, washing machines with installation support..."
          {...register('about')}
          multiline
          rows={4}
          error={!!errors.about}
          helperText={errors.about?.message}
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.5 }}>
                <DescriptionIcon fontSize="small" sx={{ color: 'primary.main' }} />
              </InputAdornment>
            ),
          }}
        />
      )}

      {showTypeSpecific && <TypeSpecificFields control={control} businessType={businessType} />}
    </Stack>
  );
}

