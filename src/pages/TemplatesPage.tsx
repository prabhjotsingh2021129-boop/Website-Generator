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
        background:
          'radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.12), transparent 50%), radial-gradient(circle at 100% 100%, rgba(236, 72, 153, 0.08), transparent 50%), #070a13',
        color: '#ffffff',
      }}
    >
      <Container maxWidth="lg" sx={{ textAlign: 'center', mb: { xs: 5, md: 6 }, position: 'relative', zIndex: 1 }}>
        {/* Top Glowing Badge */}
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.8,
            bgcolor: 'rgba(99, 102, 241, 0.14)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            color: '#a5b4fc',
            px: 2,
            py: 0.6,
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            mb: 2.5,
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.2)',
          }}
        >
          <AutoAwesomeIcon sx={{ fontSize: 16, color: '#818cf8' }} />
          PREMIUM DESIGN COLLECTION
        </Box>

        {/* Title */}
        <Typography
          variant="h3"
          sx={{
            fontWeight: 900,
            fontSize: { xs: '2.2rem', sm: '3rem', md: '3.6rem' },
            letterSpacing: '-0.03em',
            mb: 2,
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
            lineHeight: 1.65,
            fontSize: { xs: '1rem', md: '1.15rem' },
            color: '#94a3b8',
          }}
        >
          {subtitle}
        </Typography>

        {/* Project Type Selector Tabs */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4, mb: 1 }}>
          <Tabs
            value={resolvedProjectType}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              bgcolor: 'rgba(255, 255, 255, 0.05)',
              p: 0.75,
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              '& .MuiTabs-indicator': {
                bgcolor: '#4f46e5',
                height: '100%',
                borderRadius: '12px',
                zIndex: 0,
              },
            }}
          >
            <Tab
              icon={<CreditCardIcon sx={{ fontSize: 18 }} />}
              iconPosition="start"
              label="Digital Business Cards"
              value="business-card"
              sx={{
                fontWeight: 700,
                fontSize: '0.9rem',
                textTransform: 'none',
                zIndex: 1,
                px: 2.5,
                py: 1,
                minHeight: 44,
                borderRadius: '12px',
                color: resolvedProjectType === 'business-card' ? '#ffffff !important' : '#94a3b8',
              }}
            />
            <Tab
              icon={<LanguageIcon sx={{ fontSize: 18 }} />}
              iconPosition="start"
              label="Mini Websites"
              value="mini-site"
              sx={{
                fontWeight: 700,
                fontSize: '0.9rem',
                textTransform: 'none',
                zIndex: 1,
                px: 2.5,
                py: 1,
                minHeight: 44,
                borderRadius: '12px',
                color: resolvedProjectType === 'mini-site' ? '#ffffff !important' : '#94a3b8',
              }}
            />
            <Tab
              icon={<LayersIcon sx={{ fontSize: 18 }} />}
              iconPosition="start"
              label="Full Websites"
              value="website"
              sx={{
                fontWeight: 700,
                fontSize: '0.9rem',
                textTransform: 'none',
                zIndex: 1,
                px: 2.5,
                py: 1,
                minHeight: 44,
                borderRadius: '12px',
                color: resolvedProjectType === 'website' ? '#ffffff !important' : '#94a3b8',
              }}
            />
          </Tabs>
        </Box>

        {/* Quick Metrics Bar */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: { xs: 1.5, sm: 2.5 },
            mt: 3,
            pt: 2.5,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          {METRICS.map((metric, idx) => (
            <Box
              key={idx}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '999px',
                px: 2,
                py: 0.6,
              }}
            >
              {metric.icon}
              <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: '#cbd5e1' }}>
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
