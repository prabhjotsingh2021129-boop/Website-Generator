import { Box, Chip, Container, Stack, Typography, alpha } from '@mui/material';
import { useSiteConfig } from '../context/SiteConfigContext';

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80',
];

export function GallerySection() {
  const config = useSiteConfig();
  const images = config.galleryImages && config.galleryImages.length > 0 ? config.galleryImages : DEFAULT_IMAGES;

  return (
    <Box
      id="gallery"
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        bgcolor: '#081325',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 10% 0%, rgba(255, 92, 57, 0.22) 0%, transparent 40%), radial-gradient(circle at 95% 10%, rgba(20, 184, 166, 0.2) 0%, transparent 35%)',
          opacity: 0.55,
          pointerEvents: 'none',
        }}
      />
      <Container maxWidth="xl">
        <Stack alignItems="center" spacing={2} sx={{ mb: 5, position: 'relative', zIndex: 1 }}>
          <Chip
            label="Classic Showcase"
            sx={{
              bgcolor: alpha('#fff', 0.08),
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.2)',
              letterSpacing: 0.6,
              fontWeight: 700,
            }}
          />
          <Typography variant="h2" fontWeight={800} textAlign="center" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3rem' }, mb: 0 }}>
            Our <Box component="span" sx={{ color: 'primary.main', fontStyle: 'italic' }}>Gallery</Box>
          </Typography>
          <Typography
            variant="body1"
            textAlign="center"
            sx={{ color: 'rgba(255,255,255,0.78)', maxWidth: 680 }}
          >
            A curated glimpse of our quality, craftsmanship, and customer experience.
          </Typography>
        </Stack>

        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            p: { xs: 1.2, md: 1.8 },
            borderRadius: 5,
            border: '1px solid rgba(255,255,255,0.12)',
            bgcolor: 'rgba(255,255,255,0.03)',
            backdropFilter: 'blur(6px)',
            boxShadow: '0 34px 60px -44px rgba(0, 0, 0, 0.9)',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gridAutoRows: { xs: '240px', md: '260px' },
            gap: { xs: 1.5, md: 2 },
          }}
        >
          {images.map((src, index) => {
            let gridColumn = 'auto';
            let gridRow = 'auto';

            if (index === 0) { gridColumn = 'span 2'; gridRow = 'span 2'; }
            if (index === 3) { gridColumn = 'span 2'; }
            if (index === 4) { gridRow = 'span 2'; }

            return (
              <Box
                key={index}
                sx={{
                  gridColumn: { md: gridColumn },
                  gridRow: { md: gridRow },
                  borderRadius: 3.5,
                  overflow: 'hidden',
                  position: 'relative',
                  border: '1px solid rgba(255,255,255,0.14)',
                  boxShadow: '0 20px 38px -30px rgba(0,0,0,0.85)',
                  transform: 'translateY(0)',
                  transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 28px 46px -28px rgba(0,0,0,0.9)',
                    borderColor: 'rgba(255,255,255,0.28)',
                  },
                  '&:hover img': { transform: 'scale(1.07)' },
                  '&:hover .overlay': { opacity: 1 },
                  '&:hover .index-chip': { transform: 'translateY(0)', opacity: 1 },
                }}
              >
                <Box
                  component="img"
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  loading="lazy"
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.65s cubic-bezier(0.4, 0, 0.2, 1)' }}
                />
                <Box
                  className="index-chip"
                  sx={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    bgcolor: alpha('#081325', 0.62),
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.2)',
                    px: 1.1,
                    py: 0.35,
                    borderRadius: 99,
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: 0.8,
                    opacity: 0.85,
                    transform: 'translateY(-4px)',
                    transition: 'all 0.35s ease',
                  }}
                >
                  {String(index + 1).padStart(2, '0')}
                </Box>
                <Box
                  className="overlay"
                  sx={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background:
                      'linear-gradient(to top, rgba(8, 19, 37, 0.78) 0%, rgba(8, 19, 37, 0.3) 45%, rgba(8, 19, 37, 0.1) 100%)',
                    backdropFilter: 'blur(4px)',
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    px: 2,
                    pb: 2,
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={700} sx={{ color: '#fff', letterSpacing: 0.6 }}>
                    Featured Work
                  </Typography>
                  <Typography variant="overline" fontWeight={700} sx={{ color: 'primary.main', letterSpacing: 1.1 }}>
                    View
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}
