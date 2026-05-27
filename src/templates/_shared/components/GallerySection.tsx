import { Box, Container, ImageList, ImageListItem, Typography } from '@mui/material';
import { useSiteConfig } from '../context/SiteConfigContext';

export function GallerySection() {
  const config = useSiteConfig();
  const images = config.galleryImages?.filter(Boolean) ?? [];
  if (images.length === 0) return null;

  return (
    <Box component="section" id="gallery" sx={{ py: 6, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography variant="h4" component="h2" gutterBottom fontWeight={700}>
          Gallery
        </Typography>
        <ImageList variant="masonry" cols={3} gap={8} sx={{ display: { xs: 'block', sm: 'grid' } }}>
          {images.map((src, i) => (
            <ImageListItem key={src + i}>
              <img src={src} alt={`${config.businessName} gallery ${i + 1}`} loading="lazy" />
            </ImageListItem>
          ))}
        </ImageList>
      </Container>
    </Box>
  );
}
