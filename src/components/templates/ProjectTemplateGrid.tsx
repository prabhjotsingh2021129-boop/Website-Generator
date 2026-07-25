import { useState } from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CloseIcon from '@mui/icons-material/Close';
import VisibilityIcon from '@mui/icons-material/Visibility';
import {
  Box,
  Button,
  Card,
  Container,
  Dialog,
  Grid,
  IconButton,
  Typography,
  useTheme,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getSampleConfig } from '@/data/sampleData';
import { PROJECT_TEMPLATE_OPTIONS, type ProjectTemplateOption } from '@/data/projectTemplates';
import { TemplatePreview } from '@/templates/previewRegistry';
import { useSiteStore } from '@/state/useSiteStore';
import type { ProjectType } from '@/types/project';
import type { SiteConfig } from '@/types/siteConfig';

const TEMPLATE_THEMES: Record<
  string,
  {
    bannerGradient: string;
    borderColor: string;
    bgGlow: string;
    badgeColor: string;
    badgeText: string;
  }
> = {
  'classic-card': {
    bannerGradient: 'linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%)',
    borderColor: 'rgba(5, 150, 105, 0.35)',
    bgGlow: 'rgba(5, 150, 105, 0.15)',
    badgeColor: '#059669',
    badgeText: 'EMERALD CLASSIC',
  },
  'modern-card': {
    bannerGradient: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #818cf8 100%)',
    borderColor: 'rgba(99, 102, 241, 0.35)',
    bgGlow: 'rgba(99, 102, 241, 0.15)',
    badgeColor: '#6366f1',
    badgeText: 'INDIGO GLASS',
  },
  'minimal-card': {
    bannerGradient: 'linear-gradient(135deg, #d97706 0%, #f59e0b 50%, #b45309 100%)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    badgeColor: '#f59e0b',
    badgeText: 'DARK GOLD EXECUTIVE',
  },
  'creative-card': {
    bannerGradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    bgGlow: 'rgba(168, 85, 247, 0.15)',
    badgeColor: '#a855f7',
    badgeText: 'GRADIENT MESH',
  },
  'luxury-card': {
    bannerGradient: 'linear-gradient(135deg, #fef08a 0%, #eab308 50%, #ca8a04 100%)',
    borderColor: 'rgba(234, 179, 8, 0.4)',
    bgGlow: 'rgba(234, 179, 8, 0.18)',
    badgeColor: '#ca8a04',
    badgeText: '24K GOLD FOIL',
  },
  'cyber-card': {
    bannerGradient: 'linear-gradient(135deg, #0891b2 0%, #06b6d4 50%, #22d3ee 100%)',
    borderColor: 'rgba(6, 182, 212, 0.4)',
    bgGlow: 'rgba(6, 182, 212, 0.18)',
    badgeColor: '#06b6d4',
    badgeText: 'CYBER NEON',
  },
  'emerald-card': {
    bannerGradient: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #10b981 100%)',
    borderColor: 'rgba(16, 185, 129, 0.35)',
    bgGlow: 'rgba(16, 185, 129, 0.15)',
    badgeColor: '#10b981',
    badgeText: 'ORGANIC MINT',
  },
  'sunset-card': {
    bannerGradient: 'linear-gradient(135deg, #f97316 0%, #e11d48 50%, #be123c 100%)',
    borderColor: 'rgba(249, 115, 22, 0.35)',
    bgGlow: 'rgba(249, 115, 22, 0.15)',
    badgeColor: '#f97316',
    badgeText: 'SUNSET HORIZON',
  },
  'starter-mini': {
    bannerGradient: 'linear-gradient(135deg, #0284c7 0%, #38bdf8 50%, #60a5fa 100%)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    bgGlow: 'rgba(56, 189, 248, 0.15)',
    badgeColor: '#38bdf8',
    badgeText: 'PUNJAB IT GRID',
  },
  'showcase-mini': {
    bannerGradient: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #818cf8 100%)',
    borderColor: 'rgba(99, 102, 241, 0.35)',
    bgGlow: 'rgba(99, 102, 241, 0.15)',
    badgeColor: '#6366f1',
    badgeText: 'VISUAL SHOWCASE',
  },
  'corporate-mini': {
    bannerGradient: 'linear-gradient(135deg, #0b132b 0%, #1c2541 50%, #38bdf8 100%)',
    borderColor: 'rgba(56, 189, 248, 0.35)',
    bgGlow: 'rgba(56, 189, 248, 0.15)',
    badgeColor: '#38bdf8',
    badgeText: 'EXECUTIVE DASHBOARD',
  },
  'creative-mini': {
    bannerGradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%)',
    borderColor: 'rgba(168, 85, 247, 0.35)',
    bgGlow: 'rgba(168, 85, 247, 0.15)',
    badgeColor: '#a855f7',
    badgeText: 'STUDIO AGENCY',
  },
  'luxury-mini': {
    bannerGradient: 'linear-gradient(135deg, #171717 0%, #ca8a04 50%, #eab308 100%)',
    borderColor: 'rgba(234, 179, 8, 0.4)',
    bgGlow: 'rgba(234, 179, 8, 0.18)',
    badgeColor: '#eab308',
    badgeText: 'LUXURY ATELIER',
  },
  'health-mini': {
    bannerGradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 50%, #10b981 100%)',
    borderColor: 'rgba(2, 132, 199, 0.35)',
    bgGlow: 'rgba(2, 132, 199, 0.15)',
    badgeColor: '#0284c7',
    badgeText: 'MEDICAL CARE',
  },
  'fitness-mini': {
    bannerGradient: 'linear-gradient(135deg, #0f172a 0%, #d97706 50%, #ef4444 100%)',
    borderColor: 'rgba(245, 158, 11, 0.35)',
    bgGlow: 'rgba(245, 158, 11, 0.15)',
    badgeColor: '#f59e0b',
    badgeText: 'FITNESS GYM',
  },
  'restaurant-mini': {
    bannerGradient: 'linear-gradient(135deg, #18181b 0%, #d97706 50%, #b45309 100%)',
    borderColor: 'rgba(217, 119, 6, 0.35)',
    bgGlow: 'rgba(217, 119, 6, 0.15)',
    badgeColor: '#d97706',
    badgeText: 'FINE DINING & CAFE',
  },
};

export function ProjectTemplateGrid({ projectType }: { projectType: ProjectType }) {
  const navigate = useNavigate();
  const setBusinessType = useSiteStore((s) => s.setBusinessType);
  const setConfig = useSiteStore((s) => s.setConfig);
  const options = PROJECT_TEMPLATE_OPTIONS[projectType] || [];
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const [previewTemplate, setPreviewTemplate] = useState<ProjectTemplateOption | null>(null);

  const handleSelectTemplate = (template: ProjectTemplateOption) => {
    setBusinessType(template.businessType);
    const nextConfig = useSiteStore.getState().config;
    if (nextConfig) {
      setConfig({
        ...nextConfig,
        projectType,
        templateMeta: {
          ...(nextConfig.templateMeta ?? {}),
          selectedTemplateId: template.id,
        },
      });
    }
    navigate(
      `/build/${template.businessType}?projectType=${projectType}&templateId=${template.id}`,
    );
  };

  const getPreviewConfig = (template: ProjectTemplateOption): SiteConfig => {
    const sample = getSampleConfig(template.businessType);
    return {
      ...sample,
      projectType,
      templateMeta: {
        ...(sample.templateMeta ?? {}),
        selectedTemplateId: template.id,
      },
    };
  };

  return (
    <Box>
      <Grid container spacing={3.5}>
        {options.map((template) => {
          const themeStyle = TEMPLATE_THEMES[template.id] || {
            bannerGradient: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
            borderColor: 'rgba(99, 102, 241, 0.35)',
            bgGlow: 'rgba(99, 102, 241, 0.15)',
            badgeColor: '#6366f1',
            badgeText: 'TEMPLATE',
          };

          const featureList = template.features
            .split(',')
            .map((f) => f.trim())
            .filter(Boolean);

          return (
            <Grid item xs={12} md={6} key={template.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '24px',
                  bgcolor: isDark ? 'rgba(15, 23, 42, 0.65)' : '#ffffff',
                  backdropFilter: isDark ? 'blur(16px)' : 'none',
                  border: isDark ? `1px solid ${themeStyle.borderColor}` : '1px solid rgba(0, 0, 0, 0.08)',
                  overflow: 'hidden',
                  position: 'relative',
                  boxShadow: isDark
                    ? `0 20px 40px -15px ${themeStyle.bgGlow}`
                    : '0 10px 30px -5px rgba(0, 0, 0, 0.06)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    borderColor: isDark ? '#ffffff' : themeStyle.badgeColor,
                    boxShadow: isDark
                      ? `0 30px 60px -12px ${themeStyle.bgGlow}`
                      : `0 20px 40px -10px ${themeStyle.bgGlow}`,
                  },
                }}
              >
                {/* Banner Gradient Header */}
                <Box
                  sx={{
                    p: 2.5,
                    px: 3,
                    background: themeStyle.bannerGradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: '1.15rem',
                      color: '#ffffff',
                      textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    }}
                  >
                    {template.title}
                  </Typography>

                  <Box
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.95)',
                      color: '#0f172a',
                      fontWeight: 800,
                      fontSize: '0.68rem',
                      letterSpacing: '0.06em',
                      px: 1.4,
                      py: 0.4,
                      borderRadius: '999px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    }}
                  >
                    {themeStyle.badgeText}
                  </Box>
                </Box>

                {/* Card Main Body */}
                <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  {/* Description */}
                  <Typography
                    sx={{
                      color: isDark ? '#cbd5e1' : '#475569',
                      fontSize: '0.9rem',
                      lineHeight: 1.6,
                      mb: 2.5,
                    }}
                  >
                    {template.description}
                  </Typography>

                  {/* Feature Chips Grid */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {featureList.map((feat, fIdx) => (
                      <Box
                        key={fIdx}
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.6,
                          bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(79, 70, 229, 0.06)',
                          border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(79, 70, 229, 0.15)',
                          borderRadius: '8px',
                          px: 1.2,
                          py: 0.4,
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          color: isDark ? '#e2e8f0' : '#4338ca',
                        }}
                      >
                        <Box
                          sx={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            bgcolor: themeStyle.badgeColor,
                          }}
                        />
                        {feat}
                      </Box>
                    ))}
                  </Box>

                  {/* Spacer */}
                  <Box sx={{ flexGrow: 1 }} />

                  {/* Dual Action Controls */}
                  <Grid container spacing={1.5}>
                    <Grid item xs={5}>
                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => setPreviewTemplate(template)}
                        startIcon={<VisibilityIcon />}
                        sx={{
                          py: 1.1,
                          borderRadius: '12px',
                          fontWeight: 700,
                          fontSize: '0.82rem',
                          textTransform: 'none',
                          borderColor: isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
                          color: isDark ? '#ffffff' : '#334155',
                          bgcolor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
                          '&:hover': {
                            borderColor: themeStyle.badgeColor,
                            bgcolor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(79, 70, 229, 0.05)',
                          },
                        }}
                      >
                        Preview
                      </Button>
                    </Grid>

                    <Grid item xs={7}>
                      <Button
                        fullWidth
                        variant="contained"
                        onClick={() => handleSelectTemplate(template)}
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                          py: 1.1,
                          borderRadius: '12px',
                          fontWeight: 700,
                          fontSize: '0.84rem',
                          textTransform: 'none',
                          background: themeStyle.bannerGradient,
                          color: '#ffffff',
                          boxShadow: `0 4px 14px ${themeStyle.bgGlow}`,
                          '&:hover': {
                            filter: 'brightness(0.95)',
                          },
                        }}
                      >
                        Use Template
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </Card>
            </Grid>
          );
        })}

        {options.length === 0 && (
          <Box sx={{ px: 2, py: 4, width: '100%', textAlign: 'center' }}>
            <Typography color="text.secondary">No templates available yet for this project type.</Typography>
          </Box>
        )}
      </Grid>

      {/* FULL SCREEN INTERACTIVE LIVE PREVIEW DIALOG */}
      <Dialog
        fullScreen
        open={Boolean(previewTemplate)}
        onClose={() => setPreviewTemplate(null)}
        PaperProps={{
          sx: {
            bgcolor: '#070a13',
            color: '#ffffff',
          },
        }}
      >
        {previewTemplate && (
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            {/* Top Modal Navigation Header */}
            <Box
              sx={{
                p: 2,
                px: 3,
                bgcolor: 'rgba(15, 23, 42, 0.95)',
                backdropFilter: 'blur(16px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                zIndex: 10,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography sx={{ fontWeight: 800, fontSize: '1.2rem', color: '#ffffff' }}>
                  Live Preview: {previewTemplate.title}
                </Typography>
                <Box
                  sx={{
                    bgcolor: 'rgba(99, 102, 241, 0.2)',
                    color: '#a5b4fc',
                    px: 1.5,
                    py: 0.3,
                    borderRadius: '999px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                  }}
                >
                  INTERACTIVE DEMO MODE
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Button
                  variant="contained"
                  onClick={() => {
                    const t = previewTemplate;
                    setPreviewTemplate(null);
                    handleSelectTemplate(t);
                  }}
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                    color: '#ffffff',
                    borderRadius: '999px',
                    px: 2.5,
                    py: 0.8,
                    fontWeight: 700,
                    fontSize: '0.85rem',
                    textTransform: 'none',
                  }}
                >
                  Select & Use Template
                </Button>

                <IconButton
                  onClick={() => setPreviewTemplate(null)}
                  sx={{
                    color: '#ffffff',
                    bgcolor: 'rgba(255, 255, 255, 0.08)',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.15)' },
                  }}
                >
                  <CloseIcon />
                </IconButton>
              </Box>
            </Box>

            {/* Live Template Container Body */}
            <Box sx={{ flexGrow: 1, overflowY: 'auto', bgcolor: '#070a13' }}>
              <Container maxWidth="xl" disableGutters sx={{ py: 3 }}>
                <TemplatePreview config={getPreviewConfig(previewTemplate)} />
              </Container>
            </Box>
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
