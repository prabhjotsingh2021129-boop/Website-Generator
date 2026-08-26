import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import LanguageIcon from '@mui/icons-material/Language';
import LayersIcon from '@mui/icons-material/Layers';
import PaletteIcon from '@mui/icons-material/Palette';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import TouchAppIcon from '@mui/icons-material/TouchApp';
import { Box, Container, Typography, useTheme, Tab, Tabs } from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { BusinessTypeGrid } from '@/components/business/BusinessTypeGrid';
import { ProjectTemplateGrid } from '@/components/templates/ProjectTemplateGrid';
import { usePageSeo } from '@/hooks/usePageSeo';
import type { ProjectType } from '@/types/project';

const METRICS = [
  { icon: <PaletteIcon sx={{ color: '#a855f7', fontSize: 20 }} />, text: '8 Designer Layouts' },
  { icon: <TouchAppIcon sx={{ color: '#38bdf8', fontSize: 20 }} />, text: 'Interactive Live Preview' },
  { icon: <SmartphoneIcon sx={{ color: '#10b981', fontSize: 20 }} />, text: 'Mobile & Desktop Optimized' },
  { icon: <FlashOnIcon sx={{ color: '#f59e0b', fontSize: 20 }} />, text: 'Instant Setup' },
];

export function TemplatesPage() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const navigate = useNavigate();
  const { projectType } = useParams<{ projectType?: string }>();
  const resolvedProjectType: ProjectType = (
    projectType === 'business-card' || projectType === 'mini-site' || projectType === 'website'
      ? projectType
      : 'website'
  ) as ProjectType;

  const title =
    resolvedProjectType === 'business-card'
      ? 'Choose a Business Card Template'
      : resolvedProjectType === 'mini-site'
        ? 'Choose a Mini Website Template'
        : 'Select a Full Website Category';

  const subtitle =
    resolvedProjectType === 'business-card'
      ? 'Pick from our 8 high-end digital visiting card styles. Test live interactive previews before customizing.'
      : resolvedProjectType === 'mini-site'
        ? 'Pick a single-page mini website style with digital solutions grid, bank payment QR, and lead forms.'
        : 'Choose a business category below to start building your multi-page full website.';

  const seoTitle =
    resolvedProjectType === 'business-card'
      ? 'Templates - Digital Business Card Designs'
      : resolvedProjectType === 'mini-site'
        ? 'Templates - Mini Site Designs'
        : 'Templates - Full Website Designs';

  const seoDescription =
    resolvedProjectType === 'business-card'
      ? 'Browse premium digital business card templates and launch a modern card with QR, contact save, and social links.'
      : resolvedProjectType === 'mini-site'
        ? 'Pick a mini site template for your business with services, contact, payment, and lead sections optimized for mobile.'
        : 'Explore full website templates by business category and launch a complete multi-page site in minutes.';

  const seoPath =
    resolvedProjectType === 'website'
      ? '/templates'
      : `/templates/${resolvedProjectType}`;

  usePageSeo({
    title: seoTitle,
    description: seoDescription,
    path: seoPath,
    keywords:
      'website templates, digital business card templates, mini site templates, business website design templates',
  });

  const handleTabChange = (_: React.SyntheticEvent, newValue: string) => {
    navigate(`/templates/${newValue}`);
  };

  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        pt: { xs: 5, md: 8 },
        pb: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
        background: isDark
          ? 'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.15), transparent 50%), radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.1), transparent 50%), #070a13'
          : 'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.08), transparent 50%), radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.05), transparent 50%), #f8fafc',
        color: isDark ? '#ffffff' : '#0f172a',
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      <Container maxWidth="lg" sx={{ textAlign: 'center', mb: { xs: 4, md: 6 }, position: 'relative', zIndex: 1 }}>
        {/* Top Glowing Badge */}
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.8,
            bgcolor: isDark ? 'rgba(99, 102, 241, 0.14)' : 'rgba(99, 102, 241, 0.08)',
            border: isDark ? '1px solid rgba(99, 102, 241, 0.35)' : '1px solid rgba(99, 102, 241, 0.25)',
            color: isDark ? '#a5b4fc' : '#4f46e5',
            px: { xs: 1.5, sm: 2 },
            py: 0.6,
            borderRadius: '999px',
            fontSize: { xs: '0.68rem', sm: '0.78rem' },
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            mb: { xs: 2, md: 2.5 },
            boxShadow: isDark ? '0 0 20px rgba(99, 102, 241, 0.2)' : '0 4px 14px rgba(79, 70, 229, 0.12)',
          }}
        >
          <AutoAwesomeIcon sx={{ fontSize: { xs: 14, sm: 16 }, color: isDark ? '#818cf8' : '#6366f1' }} />
          PREMIUM DESIGN COLLECTION
        </Box>

        {/* Title */}
        <Typography
          variant="h3"
          sx={{
            fontWeight: 900,
            fontSize: { xs: '1.65rem', sm: '2.5rem', md: '3.6rem' },
            letterSpacing: '-0.03em',
            mb: 1.5,
            background: isDark
              ? 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #94a3b8 100%)'
              : 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {title}
        </Typography>

        {/* Subtitle */}
        <Typography
          sx={{
            fontWeight: 400,
            maxWidth: '680px',
            mx: 'auto',
            lineHeight: 1.6,
            fontSize: { xs: '0.88rem', sm: '1.05rem', md: '1.15rem' },
            color: isDark ? '#94a3b8' : '#475569',
          }}
        >
          {subtitle}
        </Typography>

        {/* Project Type Selector Tabs */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 3, sm: 4 }, mb: 1, maxWidth: '100%' }}>
          <Tabs
            value={resolvedProjectType}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              maxWidth: '100%',
              bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
              p: 0.5,
              borderRadius: '16px',
              border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
              boxShadow: isDark ? 'none' : '0 4px 20px rgba(0, 0, 0, 0.04)',
              '& .MuiTabs-indicator': {
                bgcolor: '#4f46e5',
                height: '100%',
                borderRadius: '12px',
                zIndex: 0,
              },
            }}
          >
            <Tab
              icon={<CreditCardIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />}
              iconPosition="start"
              label="Digital Business Cards"
              value="business-card"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '0.78rem', sm: '0.9rem' },
                textTransform: 'none',
                zIndex: 1,
                px: { xs: 1.5, sm: 2.5 },
                py: 0.8,
                minHeight: 40,
                borderRadius: '12px',
                color: resolvedProjectType === 'business-card' ? '#ffffff !important' : isDark ? '#94a3b8' : '#64748b',
              }}
            />
            <Tab
              icon={<LanguageIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />}
              iconPosition="start"
              label="Mini Websites"
              value="mini-site"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '0.78rem', sm: '0.9rem' },
                textTransform: 'none',
                zIndex: 1,
                px: { xs: 1.5, sm: 2.5 },
                py: 0.8,
                minHeight: 40,
                borderRadius: '12px',
                color: resolvedProjectType === 'mini-site' ? '#ffffff !important' : isDark ? '#94a3b8' : '#64748b',
              }}
            />
            <Tab
              icon={<LayersIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />}
              iconPosition="start"
              label="Full Websites"
              value="website"
              sx={{
                fontWeight: 700,
                fontSize: { xs: '0.78rem', sm: '0.9rem' },
                textTransform: 'none',
                zIndex: 1,
                px: { xs: 1.5, sm: 2.5 },
                py: 0.8,
                minHeight: 40,
                borderRadius: '12px',
                color: resolvedProjectType === 'website' ? '#ffffff !important' : isDark ? '#94a3b8' : '#64748b',
              }}
            />
          </Tabs>
        </Box>

        {/* Quick Metrics Bar (Scrollable on mobile) */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: { xs: 'nowrap', sm: 'wrap' },
            justifyContent: { xs: 'flex-start', sm: 'center' },
            gap: { xs: 1, sm: 2.5 },
            mt: { xs: 2.5, sm: 3 },
            pt: 2.5,
            pb: { xs: 1, sm: 0 },
            borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {METRICS.map((metric, idx) => (
            <Box
              key={idx}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.8,
                bgcolor: isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff',
                border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: isDark ? 'none' : '0 2px 10px rgba(0, 0, 0, 0.03)',
                borderRadius: '999px',
                px: { xs: 1.5, sm: 2 },
                py: 0.5,
                flexShrink: 0,
              }}
            >
              {metric.icon}
              <Typography sx={{ fontSize: { xs: '0.72rem', sm: '0.78rem' }, fontWeight: 600, color: isDark ? '#cbd5e1' : '#334155', whiteSpace: 'nowrap' }}>
                {metric.text}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Main Grid Container */}
      <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 }, position: 'relative', zIndex: 1 }}>
        {resolvedProjectType === 'website' ? (
          <BusinessTypeGrid />
        ) : (
          <ProjectTemplateGrid projectType={resolvedProjectType} />
        )}
      </Container>
    </Box>
  );
}
