import { Box, Card, CardMedia, CardContent, Container, Grid, Typography } from '@mui/material';
import { useSiteConfig } from '@shared/context/SiteConfigContext';

export function CollectionsSection() {
  const config = useSiteConfig();
  const meta = config.templateMeta as { collections?: { name: string; image?: string }[] };
  const collections =
    meta?.collections?.length
      ? meta.collections
      : config.services.map((s) => ({ name: s.title, image: s.image }));

  return (
    <Box id="collections" component="section" sx={{ py: 6 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Collections
        </Typography>
        <Grid container spacing={3}>
          {collections.map((c) => (
            <Grid item xs={12} sm={4} key={c.name}>
              <Card>
                <CardMedia
                  component="div"
                  sx={{
                    height: 160,
                    bgcolor: 'grey.300',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundImage: c.image ? `url(${c.image})` : undefined,
                    backgroundSize: 'cover',
                  }}
                >
                  {!c.image && <Typography fontSize={48}>👟</Typography>}
                </CardMedia>
                <CardContent>
                  <Typography variant="h6">{c.name}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
