import { Box, Container, Typography } from '@mui/material';

const SERVICES = [
  { title: 'Hair Styling', desc: 'Expert cuts, coloring, and styling tailored to you.', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80', span: 2 },
  { title: 'Bridal Makeup', desc: 'Flawless makeup for your special day.', img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80', span: 1 },
  { title: 'Skin Care', desc: 'Rejuvenating facials and skin treatments.', img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80', span: 1 },
  { title: 'Nail Art', desc: 'Creative and elegant nail designs.', img: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=600&q=80', span: 2 },
];

export function BeautyServices() {
  return (
    <Box id="services" component="section" sx={{ py: { xs: 12, md: 16 }, bgcolor: 'background.default' }}>
      <Container maxWidth="xl">
        <Typography variant="h2" fontWeight={800} textAlign="center" gutterBottom sx={{ fontSize: { xs: '2.5rem', md: '4.5rem' }, mb: 8 }}>
          Signature <Box component="span" sx={{ color: 'primary.main', fontStyle: 'italic' }}>Services</Box>
        </Typography>

        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, 
            gap: 3,
            autoRows: '350px'
          }}
        >
          {SERVICES.map((s, idx) => (
            <Box 
              key={idx} 
              sx={{ 
                gridColumn: { md: `span ${s.span}` },
                position: 'relative',
                borderRadius: 6,
                overflow: 'hidden',
                bgcolor: '#0B1729',
                '&:hover img': { transform: 'scale(1.05)' },
                '&:hover .content': { transform: 'translateY(0)', opacity: 1 }
              }}
            >
              <Box 
                component="img" 
                src={s.img} 
                alt={s.title}
                sx={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7, transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)' }}
              />
              <Box 
                className="content"
                sx={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  p: { xs: 3, md: 5 },
                  background: 'linear-gradient(to top, rgba(11, 23, 41, 0.9), transparent)',
                  color: '#fff',
                  transform: 'translateY(20px)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              >
                <Typography variant="h4" fontWeight={700} gutterBottom sx={{ fontFamily: '"Fraunces", serif' }}>
                  {s.title}
                </Typography>
                <Typography variant="body1" sx={{ opacity: 0.8, maxWidth: 400 }}>
                  {s.desc}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
