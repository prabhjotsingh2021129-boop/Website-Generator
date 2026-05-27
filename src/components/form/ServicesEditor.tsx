import { Button, IconButton, Stack, TextField, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useFieldArray, useFormContext } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';

export function ServicesEditor() {
  const { control, register } = useFormContext<SiteFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: 'services' });

  return (
    <Stack spacing={2}>
      <Typography variant="subtitle1">Services / Products</Typography>
      {fields.map((field, index) => (
        <Stack key={field.id} spacing={1} sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="caption">Service {index + 1}</Typography>
            <IconButton size="small" onClick={() => remove(index)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Stack>
          <TextField label="Title *" size="small" {...register(`services.${index}.title`)} fullWidth />
          <TextField label="Description" size="small" {...register(`services.${index}.description`)} fullWidth />
          <TextField label="Price" size="small" {...register(`services.${index}.price`)} fullWidth />
        </Stack>
      ))}
      <Button startIcon={<AddIcon />} onClick={() => append({ title: 'New service', description: '', price: '' })}>
        Add service
      </Button>
    </Stack>
  );
}
