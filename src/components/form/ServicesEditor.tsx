import { Button, IconButton, Stack, TextField, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useFieldArray, useFormContext } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';
import { useSiteStore } from '@/state/useSiteStore';

export function ServicesEditor() {
  const { control, register, setValue, watch } = useFormContext<SiteFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: 'services' });
  const serviceValues = watch('services') ?? [];
  const addAsset = useSiteStore((state) => state.addAsset);
  const removeIndexedAsset = useSiteStore((state) => state.removeIndexedAsset);

  return (
    <Stack spacing={2}>
      <Typography variant="subtitle1">Services / Products</Typography>
      {fields.map((field, index) => (
        <Stack key={field.id} spacing={1} sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="caption">Service {index + 1}</Typography>
            <IconButton size="small" aria-label={`Remove service ${index + 1}`} onClick={() => {
              removeIndexedAsset('services', index);
              remove(index);
            }}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Stack>
          <TextField
            label="Title *"
            size="small"
            value={serviceValues[index]?.title ?? ''}
            {...register(`services.${index}.title`)}
            fullWidth
          />
          <TextField
            label="Description"
            size="small"
            value={serviceValues[index]?.description ?? ''}
            {...register(`services.${index}.description`)}
            fullWidth
          />
          <TextField
            label="Price"
            size="small"
            value={serviceValues[index]?.price ?? ''}
            {...register(`services.${index}.price`)}
            fullWidth
          />
          <TextField
            label="Service image URL"
            size="small"
            value={serviceValues[index]?.image ?? ''}
            {...register(`services.${index}.image`)}
            fullWidth
          />
          <Button
            size="small"
            variant="outlined"
            component="label"
          >
            Upload service image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const previewUrl = URL.createObjectURL(file);
                addAsset({ configField: `services.${index}.image`, file, previewUrl });
                setValue(`services.${index}.image`, previewUrl, {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }}
            />
          </Button>
          {watch(`services.${index}.image`) ? (
            <img
              src={watch(`services.${index}.image`) || ''}
              alt={`Service ${index + 1}`}
              style={{ width: 120, height: 80, objectFit: 'cover', borderRadius: 8 }}
            />
          ) : null}
        </Stack>
      ))}
      <Button startIcon={<AddIcon />} onClick={() => append({ title: 'New service', description: '', price: '' })}>
        Add service
      </Button>
    </Stack>
  );
}
