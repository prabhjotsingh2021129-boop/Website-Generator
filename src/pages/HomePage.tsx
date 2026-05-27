import { Box, Container, Typography } from '@mui/material';
import { BusinessTypeGrid } from '@/components/business/BusinessTypeGrid';

export function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={700}>
        Create a local business website
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Choose a business type below. On the next screen you will fill in the customer&apos;s
        business name, owner name, phone, address, services, photos, and colours — then preview
        and download a ready-to-run React website ZIP.
      </Typography>
      <Box sx={{ mt: 3 }}>
        <BusinessTypeGrid />
      </Box>
    </Container>
  );
}
