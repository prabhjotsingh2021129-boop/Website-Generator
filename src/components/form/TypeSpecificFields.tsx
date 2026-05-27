import { Stack, TextField, Typography, FormControlLabel, Checkbox } from '@mui/material';
import type { Control } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';
import type { BusinessTypeId } from '@/types/siteConfig';

export function TypeSpecificFields({
  control,
  businessType,
}: {
  control: Control<SiteFormValues>;
  businessType: BusinessTypeId;
}) {
  return (
    <Stack spacing={2} sx={{ pt: 1 }}>
      <Typography variant="subtitle2" color="text.secondary">
        Extra fields for {businessType.replace(/_/g, ' ')}
      </Typography>

      {businessType === 'chemist' && (
        <>
          <Controller
            name="templateMeta.deliveryAvailable"
            control={control}
            defaultValue={true}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={!!field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                }
                label="Home delivery available"
              />
            )}
          />
          <Controller
            name="templateMeta.prescriptionRequired"
            control={control}
            defaultValue={true}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={!!field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                }
                label="Prescription required for scheduled medicines"
              />
            )}
          />
        </>
      )}

      {(businessType === 'doctor' || businessType === 'dentist') && (
        <>
          <Controller
            name="templateMeta.qualifications"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField label="Qualifications" {...field} fullWidth />
            )}
          />
          <Controller
            name="templateMeta.registrationNumber"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField label="Registration number" {...field} fullWidth />
            )}
          />
          {businessType === 'doctor' && (
            <Controller
              name="templateMeta.consultationFee"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TextField label="Consultation fee" {...field} fullWidth />
              )}
            />
          )}
          {businessType === 'dentist' && (
            <Controller
              name="templateMeta.emergencyPhone"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TextField label="Emergency phone" {...field} fullWidth />
              )}
            />
          )}
        </>
      )}

      {businessType === 'laboratory' && (
        <>
          <Controller
            name="templateMeta.homeCollection"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={!!field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                }
                label="Home sample collection"
              />
            )}
          />
          <Controller
            name="templateMeta.testPackagesJson"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField
                label="Test packages (JSON)"
                multiline
                rows={3}
                helperText='[{"name":"Basic","price":"₹999","fastingRequired":true}]'
                {...field}
                fullWidth
              />
            )}
          />
        </>
      )}

      {businessType === 'departmental_store' && (
        <>
          <Controller
            name="templateMeta.categoriesText"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField label="Categories (comma-separated)" {...field} fullWidth />
            )}
          />
          <Controller
            name="templateMeta.offersText"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField label="Offers banner text" {...field} fullWidth />
            )}
          />
        </>
      )}

      {businessType === 'shoes_store' && (
        <Controller
          name="templateMeta.sizeGuideNote"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <TextField label="Size guide note" {...field} fullWidth />
          )}
        />
      )}

      {businessType === 'appliances_store' && (
        <>
          <Controller
            name="templateMeta.brandsText"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField label="Brands (comma-separated)" {...field} fullWidth />
            )}
          />
          <Controller
            name="templateMeta.emiAvailable"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={!!field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                }
                label="EMI available"
              />
            )}
          />
          <Controller
            name="templateMeta.serviceCenterPhone"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <TextField label="Service center phone" {...field} fullWidth />
            )}
          />
        </>
      )}

      {businessType === 'beauty_salon' && (
        <Controller
          name="templateMeta.packagesJson"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <TextField
              label="Packages (JSON)"
              multiline
              rows={3}
              helperText='[{"name":"Bridal","price":"₹35000","includes":["Makeup","Hair"]}]'
              {...field}
              fullWidth
            />
          )}
        />
      )}
    </Stack>
  );
}
