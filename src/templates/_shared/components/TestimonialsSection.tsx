import { Box, Card, CardContent, Container, Typography, Avatar, Rating, Stack } from '@mui/material';

type Testimonial = {
  name: string;
  text: string;
  rating: number;
  color: string;
};

const TESTIMONIALS: Testimonial[] = [
  { name: 'Sarah M.', text: 'Absolutely amazing experience! The service was top-notch and the staff was incredibly friendly. Highly recommended!', rating: 5, color: '#fce4ec' },
  { name: 'Priya K.', text: 'I am so happy with the results. Professional, clean, and exactly what I was looking for.', rating: 5, color: '#e0f2f1' },
  { name: 'Jessica T.', text: 'Best in town! They really take the time to understand what you need and deliver perfectly.', rating: 5, color: '#e8eaf6' },
  { name: 'Anita R.', text: 'Truly exceptional. I felt completely pampered and the results speak for themselves.', rating: 5, color: '#fff3e0' },
  { name: 'Emily D.', text: 'The attention to detail here is unmatched. I won\'t go anywhere else now.', rating: 5, color: '#e1f5fe' },
];

export function TestimonialsSection() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 11 }, bgcolor: 'background.default', overflow: 'hidden' }}>
      <Container maxWidth="lg" sx={{ mb: 5 }}>
        <Typography variant="h2" fontWeight={800} textAlign="center" sx={{ fontSize: { xs: '2rem', md: '3rem' }, letterSpacing: '-0.03em' }}>
          Don't just take <Box component="span" sx={{ color: 'primary.main', fontStyle: 'italic' }}>our word</Box> for it.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mt: 3 }}>
          <Typography sx={{ px: 2, py: 1, borderRadius: 99, bgcolor: 'background.paper', border: '1px solid rgba(11,23,41,0.08)', fontWeight: 700 }}>
            4.9/5 Average Rating
          </Typography>
          <Typography sx={{ px: 2, py: 1, borderRadius: 99, bgcolor: 'background.paper', border: '1px solid rgba(11,23,41,0.08)', fontWeight: 700 }}>
            1,000+ Happy Clients
          </Typography>
        </Stack>
      </Container>

      {/* Horizontally Scrollable Track */}
      <Box 
        sx={{ 
          display: 'flex', 
          overflowX: 'auto', 
          scrollSnapType: 'x mandatory',
          scrollBehavior: 'smooth',
          WebkitOverflowScrolling: 'touch',
          px: { xs: 2, md: 4 },
          pb: 4,
          '&::-webkit-scrollbar': { display: 'none' },
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}
      >
        <Box sx={{ display: 'flex', gap: 3, mx: 'auto' }}>
          {TESTIMONIALS.map((t, idx) => (
            <TestimonialCard key={idx} t={t} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <Card 
      elevation={0} 
      sx={{ 
        width: { xs: 280, md: 340 },
        mx: 1.5,
        flexShrink: 0, 
        borderRadius: 4,
        bgcolor: 'background.paper',
        border: '1px solid rgba(11,23,41,0.08)',
        transition: 'transform 0.3s ease',
        scrollSnapAlign: 'center',
        '&:hover': { transform: 'scale(1.01) translateY(-8px)' }
      }}
    >
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: t.color, display: 'grid', placeItems: 'center', mb: 2, fontWeight: 700, color: 'text.primary' }}>
          "
        </Box>
        <Rating value={t.rating} readOnly sx={{ mb: 2, color: '#FF5C39' }} />
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#0B1729', lineHeight: 1.45, fontSize: { xs: '1rem', md: '1.1rem' } }}>
          "{t.text}"
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: '#0B1729', color: '#fff', width: 42, height: 42, fontWeight: 700 }}>
            {t.name.charAt(0)}
          </Avatar>
          <Typography variant="subtitle1" fontWeight={700} color="#0B1729">{t.name}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
