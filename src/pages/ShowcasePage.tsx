import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Stack,
  Chip,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import VisibilityIcon from '@mui/icons-material/Visibility';
import BuildIcon from '@mui/icons-material/Build';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import StarIcon from '@mui/icons-material/Star';
import { BUSINESS_TYPES } from '@/config/businessTypes';
import { usePageSeo } from '@/hooks/usePageSeo';

export function ShowcasePage() {
  usePageSeo({
    title: 'Showcase - Live Business Site Demos',
    description:
      'View live SiteGenPro template demos across healthcare, retail, beauty, and service categories. Preview and customize templates instantly.',
    path: '/showcase',
    keywords:
      'website demo templates, business website showcase, mini site examples, digital business card examples',
  });

  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Healthcare', 'Retail & Store', 'Beauty & Wellness', 'Services'];

  const getCategoryGroup = (id: string) => {
    if (['doctor', 'dentist', 'chemist', 'laboratory'].includes(id)) return 'Healthcare';
    if (['appliances_store', 'departmental_store', 'shoes_store'].includes(id)) return 'Retail & Store';
    if (['beauty_salon', 'salon'].includes(id)) return 'Beauty & Wellness';
    return 'Services';
  };

  const filteredItems = BUSINESS_TYPES.filter((item) => {
    if (selectedCategory === 'All') return true;
    return getCategoryGroup(item.id) === selectedCategory;
  });

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
          <Chip
            icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}
            label="Template Showcase"
            sx={{
              mb: 2,
              px: 1.5,
              py: 0.5,
              fontWeight: 700,
              bgcolor: isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.08)',
              color: isDark ? '#34d399' : '#059669',
              border: '1px solid',
              borderColor: isDark ? 'rgba(16, 185, 129, 0.3)' : 'rgba(16, 185, 129, 0.2)',
            }}
          />
          <Typography
            variant="h2"
            fontWeight={900}
            gutterBottom
            sx={{
              fontSize: { xs: '2.2rem', sm: '3rem', md: '3.75rem' },
              letterSpacing: '-0.03em',
            }}
          >
            Built with SiteGen Pro
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 680, mx: 'auto', fontWeight: 400, fontSize: { xs: '1rem', sm: '1.2rem' } }}
          >
            Explore real interactive template demonstrations designed specifically for local business verticals.
          </Typography>
        </Box>

        {/* Filter Pills */}
        <Stack direction="row" spacing={1} justifyContent="center" flexWrap="wrap" gap={1} sx={{ mb: 6 }}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              onClick={() => setSelectedCategory(cat)}
              sx={{
                px: 2,
                py: 2.2,
                borderRadius: 4,
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                bgcolor: selectedCategory === cat
                  ? '#4f46e5'
                  : isDark
                  ? 'rgba(255,255,255,0.05)'
                  : 'rgba(0,0,0,0.05)',
                color: selectedCategory === cat ? '#ffffff' : 'text.primary',
                '&:hover': {
                  bgcolor: selectedCategory === cat ? '#4338ca' : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                },
                transition: 'all 0.2s ease',
              }}
            />
          ))}
        </Stack>

        {/* Showcase Grid */}
        <Grid container spacing={4} sx={{ mb: 10 }}>
          {filteredItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 5,
                  overflow: 'hidden',
                  bgcolor: isDark ? 'rgba(255,255,255,0.03)' : '#ffffff',
                  border: '1px solid',
                  borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                  boxShadow: isDark ? 'none' : '0 10px 30px -10px rgba(0,0,0,0.05)',
                  transition: 'transform 0.3s ease, border-color 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    borderColor: '#4f46e5',
                  },
                }}
              >
                {/* Visual Header Mockup */}
                <Box
                  sx={{
                    height: 180,
                    position: 'relative',
                    background: 'linear-gradient(135deg, #4f46e5 0%, #1e1b4b 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 3,
                    color: '#fff',
                  }}
                >
                  <Stack alignItems="center" spacing={1} textAlign="center">
                    <Chip
                      label={getCategoryGroup(item.id)}
                      size="small"
                      sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 700 }}
                    />
                    <Typography variant="h5" fontWeight={800}>
                      {item.label}
                    </Typography>
                  </Stack>
                </Box>

                <CardContent sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="body2" color="text.secondary" paragraph sx={{ flex: 1, minHeight: 48 }}>
                    {item.description}
                  </Typography>

                  <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
                    <Button
                      component={RouterLink}
                      to={`/preview/${item.id}`}
                      variant="outlined"
                      size="small"
                      fullWidth
                      startIcon={<VisibilityIcon />}
                      sx={{ borderRadius: 3, fontWeight: 700, py: 1 }}
                    >
                      Live Demo
                    </Button>
                    <Button
                      component={RouterLink}
                      to={`/build/${item.id}`}
                      variant="contained"
                      size="small"
                      fullWidth
                      startIcon={<BuildIcon />}
                      sx={{
                        borderRadius: 3,
                        fontWeight: 700,
                        py: 1,
                        background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
                      }}
                    >
                      Customize
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* CTA */}
        <Box
          sx={{
            textAlign: 'center',
            p: { xs: 4, md: 6 },
            borderRadius: 6,
            bgcolor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(79,70,229,0.03)',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(79,70,229,0.15)',
          }}
        >
          <StarIcon sx={{ fontSize: 40, color: '#f59e0b', mb: 2 }} />
          <Typography variant="h4" fontWeight={900} gutterBottom>
            Need a Custom Template for Your Vertical?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mb: 4 }}>
            Our template engine is expanding constantly. Tell us your business type and we will build a dedicated template for your vertical.
          </Typography>
          <Button
            component={RouterLink}
            to="/contact"
            variant="contained"
            size="large"
            sx={{
              px: 5,
              py: 1.5,
              borderRadius: 8,
              fontWeight: 800,
              background: 'linear-gradient(45deg, #4f46e5, #ec4899)',
            }}
          >
            Request Custom Vertical
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
