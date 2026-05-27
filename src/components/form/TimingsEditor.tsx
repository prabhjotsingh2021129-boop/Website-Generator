import { Button, IconButton, Stack, TextField, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useFieldArray, useFormContext } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';

export function TimingsEditor() {
  const { control, register } = useFormContext<SiteFormValues>();
  const { fields, append, remove } = useFieldArray({ control, name: 'timings' });

  return (
    <Stack spacing={1}>
      <Typography variant="subtitle2">Opening hours</Typography>
      {fields.map((field, index) => (
        <Stack key={field.id} direction="row" spacing={1} alignItems="center">
          <TextField label="Day" size="small" {...register(`timings.${index}.day`)} sx={{ flex: 2 }} />
          <TextField label="Open" size="small" {...register(`timings.${index}.open`)} sx={{ flex: 1 }} />
          <TextField label="Close" size="small" {...register(`timings.${index}.close`)} sx={{ flex: 1 }} />
          <IconButton onClick={() => remove(index)} aria-label="remove">
            <DeleteIcon />
          </IconButton>
        </Stack>
      ))}
      <Button
        startIcon={<AddIcon />}
        size="small"
        onClick={() => append({ day: 'New day', open: '9:00 AM', close: '6:00 PM' })}
      >
        Add row
      </Button>
    </Stack>
  );
}
