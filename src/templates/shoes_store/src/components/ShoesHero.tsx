import { Box, Button, Container, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';
import { telLink } from '@shared/utils/links';

export function ShoesHero() {
  const config = useSiteConfig();

  return (
    <Box
      id="home"
      component="section"
      sx={{
        py: 10,
        bgcolor: '#263238',
        color: '#fff',
        backgroundImage: config.heroImageUrl ? `url(${config.heroImageUrl})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="h2" fontWeight={800} letterSpacing={2}>
          {config.businessName}
        </Typography>
        <Typography variant="h6" sx={{ mt: 1, color: 'secondary.light' }}>
          {config.tagline}
        </Typography>
        <Button variant="contained" color="secondary" size="large" sx={{ mt: 3 }} href={telLink(config.phone)}>
          Visit Store
        </Button>
      </Container>
    </Box>
  );
}
