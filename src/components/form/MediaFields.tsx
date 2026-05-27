import { Button, Stack, TextField, Typography } from '@mui/material';
import type { Control, UseFormRegister } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';
import type { AssetFile } from '@/state/useSiteStore';

export function MediaFields({
  addAsset,
  assets,
  register,
  control: _control,
}: {
  addAsset: (a: AssetFile) => void;
  assets: AssetFile[];
  register: UseFormRegister<SiteFormValues>;
  control: Control<SiteFormValues>;
}) {
  const handleFile = (field: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    addAsset({
      configField: field,
      file,
      previewUrl,
      zipPath: `public/assets/${field}-${file.name}`,
    });
  };

  return (
    <Stack spacing={2}>
      <Typography variant="subtitle2">Logo</Typography>
      <Button variant="outlined" component="label">
        Upload logo
        <input type="file" hidden accept="image/*" onChange={(e) => handleFile('logoUrl', e)} />
      </Button>
      {assets.find((a) => a.configField === 'logoUrl') && (
        <img src={assets.find((a) => a.configField === 'logoUrl')!.previewUrl} alt="Logo preview" style={{ maxHeight: 80 }} />
      )}

      <Typography variant="subtitle2">Hero image</Typography>
      <Button variant="outlined" component="label">
        Upload hero
        <input type="file" hidden accept="image/*" onChange={(e) => handleFile('heroImageUrl', e)} />
      </Button>

      <Typography variant="subtitle2">Gallery (comma-separated URLs or upload)</Typography>
      <TextField label="Gallery URLs" {...register('galleryImages.0')} placeholder="Optional URL" fullWidth />
      <Button variant="outlined" component="label">
        Upload gallery image
        <input
          type="file"
          hidden
          accept="image/*"
          onChange={(e) => {
            const idx = assets.filter((a) => a.configField.startsWith('galleryImages')).length;
            handleFile(`galleryImages.${idx}`, e);
          }}
        />
      </Button>
    </Stack>
  );
}
