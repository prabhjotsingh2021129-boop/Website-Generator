import { Box, Chip, Container, Stack, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function BrandsSection() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { brands?: string[] };
  const brands = meta?.brands ?? ['Samsung', 'LG', 'Whirlpool'];

  return (
    <Box id="brands" component="section" sx={{ py: 5 }}>
      <Container maxWidth="lg">
        <Typography variant="h5" fontWeight={600} gutterBottom>
          Authorized Brands
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {brands.map((b) => (
            <Chip key={b} label={b} color="primary" variant="outlined" sx={{ fontSize: 16, py: 2.5 }} />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
