import { Box, Card, CardContent, Container, Grid, Typography, Avatar, Rating } from '@mui/material';
import { scaleUp } from '../theme/animations';

const TESTIMONIALS = [
  { name: 'Sarah M.', text: 'Absolutely amazing experience! The service was top-notch and the staff was incredibly friendly. Highly recommended!', rating: 5 },
  { name: 'Priya K.', text: 'I am so happy with the results. Professional, clean, and exactly what I was looking for.', rating: 5 },
  { name: 'Jessica T.', text: 'Best in town! They really take the time to understand what you need and deliver perfectly.', rating: 5 }
];

export function TestimonialsSection() {
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ mb: 6 }}>
          What Our Clients Say
        </Typography>
        <Grid container spacing={4}>
          {TESTIMONIALS.map((t, idx) => (
            <Grid item xs={12} md={4} key={idx} sx={{ animation: `${scaleUp} 0.5s ease-out ${idx * 0.1}s both` }}>
              <Card elevation={0} sx={{ height: '100%', borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 2 }}>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Rating value={t.rating} readOnly sx={{ mb: 2 }} />
                  <Typography variant="body1" sx={{ fontStyle: 'italic', mb: 3, color: 'text.secondary', lineHeight: 1.6 }}>
                    "{t.text}"
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>{t.name.charAt(0)}</Avatar>
                    <Typography variant="h6" fontWeight={700}>{t.name}</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
