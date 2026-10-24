import { Box, Card, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '../context/SiteConfigContext';

export function MiniSiteGallery({ isDark = false }: { isDark?: boolean }) {
  const config = useSiteConfig();
  const images = config.galleryImages ?? [];
  if (images.length === 0) return null;

  const title =
    typeof config.templateMeta?.gallerySectionTitle === 'string'
      ? config.templateMeta.gallerySectionTitle
      : 'Gallery';

  return (
    <Card
      sx={{
        p: { xs: 3, md: 4 },
        borderRadius: '24px',
        bgcolor: isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
        color: isDark ? '#ffffff' : '#0f172a',
      }}
    >
      <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', mb: 2.5 }}>{title}</Typography>
      <Grid container spacing={2}>
        {images.map((src, index) => (
          <Grid item xs={6} sm={4} key={`${src}-${index}`}>
            <Box
              component="img"
              src={src}
              alt={`Gallery ${index + 1}`}
              loading="lazy"
              sx={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: '16px' }}
            />
          </Grid>
        ))}
      </Grid>
    </Card>
  );
}
