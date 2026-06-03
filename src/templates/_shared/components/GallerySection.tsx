import { Box, Container, Typography } from '@mui/material';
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
    <Box id="gallery" component="section" sx={{ py: { xs: 12, md: 16 }, bgcolor: '#0b1729', color: '#fff' }}>
      <Container maxWidth="xl">
        <Typography variant="h2" fontWeight={800} textAlign="center" gutterBottom sx={{ fontSize: { xs: '2.5rem', md: '4.5rem' }, mb: 8 }}>
          Our <Box component="span" sx={{ color: 'primary.main', fontStyle: 'italic' }}>Gallery</Box>
        </Typography>

        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, 
            gridAutoRows: '300px',
            gap: 3 
          }}
        >
          {images.map((src, index) => {
            // Create an asymmetrical bento box layout
            let gridColumn = 'auto';
            let gridRow = 'auto';
            
            if (index === 0) { gridColumn = 'span 2'; gridRow = 'span 2'; }
            if (index === 3) { gridColumn = 'span 2'; }

            return (
              <Box 
                key={index} 
                sx={{ 
                  gridColumn: { md: gridColumn },
                  gridRow: { md: gridRow },
                  borderRadius: 6,
                  overflow: 'hidden',
                  position: 'relative',
                  '&:hover img': { transform: 'scale(1.05)' },
                  '&:hover .overlay': { opacity: 1 }
                }}
              >
                <Box 
                  component="img" 
                  src={src} 
                  alt={`Gallery ${index}`} 
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}
                />
                <Box 
                  className="overlay"
                  sx={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0, bottom: 0,
                    bgcolor: 'rgba(11, 23, 41, 0.4)',
                    backdropFilter: 'blur(4px)',
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Typography variant="h6" fontWeight={700} sx={{ color: '#fff', letterSpacing: 2 }}>
                    VIEW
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
