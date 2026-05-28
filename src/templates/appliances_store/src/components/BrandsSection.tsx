import { Box, Chip, Container, Stack, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { scaleUp } from '@shared/theme/animations';

export function BrandsSection() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { brands?: string[] };
  const brands = meta?.brands ?? ['Samsung', 'LG', 'Whirlpool', 'Sony', 'Bosch', 'Panasonic'];

  return (
    <Box id="brands" component="section" sx={{ py: 8, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" fontWeight={800} textAlign="center" gutterBottom sx={{ mb: 4 }}>
          Authorized Dealer For
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={2} justifyContent="center">
          {brands.map((b, idx) => (
            <Chip 
              key={b} 
              label={b} 
              color="primary" 
              sx={{ 
                fontSize: '1.1rem', 
                py: 3, 
                px: 2,
                borderRadius: 4,
                fontWeight: 600,
                animation: `${scaleUp} 0.5s ease-out ${idx * 0.1}s both`,
                transition: 'transform 0.2s',
                '&:hover': { transform: 'scale(1.05)' }
              }} 
            />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
