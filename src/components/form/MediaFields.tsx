import { useEffect, useRef } from 'react';
import { Button, IconButton, Stack, TextField, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Control } from 'react-hook-form';
import type { SiteFormValues } from '@/schemas/siteFormSchema';
import type { AssetFile } from '@/state/useSiteStore';
import { useFormContext } from 'react-hook-form';
import type { SiteConfig } from '@/types/siteConfig';

const DEFAULT_MINI_SITE_GALLERY = [
  'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1542744094-3a3172720177?auto=format&fit=crop&q=80&w=600',
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600',
];

export function MediaFields({
  addAsset,
  removeAsset,
  assets,
  control: _control,
  showLogo = true,
  showGallery = true,
  projectType,
}: {
  addAsset: (a: AssetFile) => void;
  removeAsset: (configField: string) => void;
  assets: AssetFile[];
  control: Control<SiteFormValues>;
  showLogo?: boolean;
  showGallery?: boolean;
  projectType?: SiteConfig['projectType'];
}) {
  const { watch, setValue } = useFormContext<SiteFormValues>();
  const galleryImages = (watch('galleryImages') ?? []).filter(Boolean);
  const seededFallbackGalleryRef = useRef(false);

  useEffect(() => {
    if (seededFallbackGalleryRef.current) return;
    if (!showGallery) return;
    if (projectType !== 'mini-site') return;
    if (galleryImages.length > 0) return;
    seededFallbackGalleryRef.current = true;
    setValue('galleryImages', DEFAULT_MINI_SITE_GALLERY, {
      shouldDirty: false,
      shouldTouch: false,
      shouldValidate: false,
    });
  }, [galleryImages.length, projectType, setValue, showGallery]);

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
      {showLogo && (
        <>
          <Typography variant="subtitle2">Logo</Typography>
          <Button variant="outlined" component="label">
            Upload logo
            <input type="file" hidden accept="image/*" onChange={(e) => handleFile('logoUrl', e)} />
          </Button>
          {assets.find((a) => a.configField === 'logoUrl') && (
            <img
              src={assets.find((a) => a.configField === 'logoUrl')!.previewUrl}
              alt="Logo preview"
              style={{ maxHeight: 80 }}
            />
          )}
        </>
      )}

      <Typography variant="subtitle2">Hero image</Typography>
      <Button variant="outlined" component="label">
        Upload hero
        <input type="file" hidden accept="image/*" onChange={(e) => handleFile('heroImageUrl', e)} />
      </Button>

      {showGallery && (
        <>
          <Typography variant="subtitle2">Gallery Images</Typography>
          <TextField
            label="Add image URL"
            placeholder="https://..."
            fullWidth
            onBlur={(e) => {
              const raw = e.target.value.trim();
              if (!raw) return;
              const current = [...galleryImages];
              current.push(raw);
              setValue('galleryImages', current, {
                shouldDirty: true,
                shouldTouch: true,
                shouldValidate: true,
              });
              e.target.value = '';
            }}
          />
          {galleryImages.length > 0 ? (
            <Stack spacing={1}>
              {galleryImages.map((img, index) => (
                <Stack
                  key={`${img}-${index}`}
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ p: 1, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}
                >
                  <img
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    style={{ width: 80, height: 56, objectFit: 'cover', borderRadius: 6 }}
                  />
                  <TextField
                    size="small"
                    value={img}
                    onChange={(e) => {
                      const current = [...galleryImages];
                      current[index] = e.target.value;
                      setValue('galleryImages', current, {
                        shouldDirty: true,
                        shouldTouch: true,
                        shouldValidate: true,
                      });
                    }}
                    fullWidth
                  />
                  <Button size="small" variant="outlined" component="label">
                    Replace
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={(e) => {
                        handleFile(`galleryImages.${index}`, e);
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const previewUrl = URL.createObjectURL(file);
                        const current = [...galleryImages];
                        current[index] = previewUrl;
                        setValue('galleryImages', current, {
                          shouldDirty: true,
                          shouldTouch: true,
                          shouldValidate: true,
                        });
                      }}
                    />
                  </Button>
                  <IconButton
                    size="small"
                    onClick={() => {
                      const current = [...galleryImages];
                      current.splice(index, 1);
                      setValue('galleryImages', current, {
                        shouldDirty: true,
                        shouldTouch: true,
                        shouldValidate: true,
                      });
                      removeAsset(`galleryImages.${index}`);
                    }}
                  >
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          ) : null}
          <Button variant="outlined" component="label">
            Upload gallery image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => {
                const idx = galleryImages.length;
                handleFile(`galleryImages.${idx}`, e);
                const file = e.target.files?.[0];
                if (!file) return;
                const previewUrl = URL.createObjectURL(file);
                setValue('galleryImages', [...galleryImages, previewUrl], {
                  shouldDirty: true,
                  shouldTouch: true,
                  shouldValidate: true,
                });
              }}
            />
          </Button>
        </>
      )}
    </Stack>
  );
}
