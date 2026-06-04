import { Box, Card, CardContent, Container, Typography, Avatar, Rating } from '@mui/material';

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
    <Box component="section" sx={{ py: { xs: 12, md: 16 }, bgcolor: 'background.default', overflow: 'hidden' }}>
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Typography variant="h2" fontWeight={800} textAlign="center" sx={{ fontSize: { xs: '2.5rem', md: '4.5rem' }, letterSpacing: '-0.04em' }}>
          Don't just take <Box component="span" sx={{ color: 'primary.main', fontStyle: 'italic' }}>our word</Box> for it.
        </Typography>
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
        width: { xs: 300, md: 400 }, 
        mx: 2, 
        flexShrink: 0, 
        borderRadius: 6, 
        bgcolor: t.color, 
        border: 'none',
        transition: 'transform 0.3s ease',
        scrollSnapAlign: 'center',
        '&:hover': { transform: 'scale(1.02) translateY(-8px)' }
      }}
    >
      <CardContent sx={{ p: { xs: 4, md: 5 } }}>
        <Rating value={t.rating} readOnly sx={{ mb: 3, color: '#FF5C39' }} />
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 4, color: '#0B1729', lineHeight: 1.5 }}>
          "{t.text}"
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: '#0B1729', color: '#fff', width: 48, height: 48, fontWeight: 700 }}>
            {t.name.charAt(0)}
          </Avatar>
          <Typography variant="subtitle1" fontWeight={700} color="#0B1729">{t.name}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
