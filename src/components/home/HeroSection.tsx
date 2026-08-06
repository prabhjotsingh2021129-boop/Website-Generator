import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Typography, Button, InputBase, useTheme } from '@mui/material';
import { keyframes } from '@mui/system';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { brandGradientCtaSx, brandGradientTextSx } from '@/theme/brandCta';
import { useSiteStore } from '@/state/useSiteStore';

const scrollUp = keyframes`
  0% { transform: translateY(0); }
  100% { transform: translateY(-50%); }
`;

const scrollDown = keyframes`
  0% { transform: translateY(-50%); }
  100% { transform: translateY(0); }
`;

type TemplateMock = {
  id: number;
  title: string;
  subtitle: string;
  img: string;
  color: string;
};

const MOCK_TEMPLATES: TemplateMock[] = [
  { id: 1, title: 'Cafe & Roastery', subtitle: 'Perfect for local coffee shops', img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80', color: '#3E2723' },
  { id: 2, title: 'Pro Plumbing', subtitle: 'Reliable service businesses', img: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=600&q=80', color: '#0D47A1' },
  { id: 3, title: 'Glow Salon', subtitle: 'Beauty and wellness', img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80', color: '#880E4F' },
  { id: 4, title: 'Iron Gym', subtitle: 'Fitness and training centers', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80', color: '#212121' },
  { id: 5, title: 'Urban Bistro', subtitle: 'Restaurants and dining', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80', color: '#b71c1c' },
  { id: 6, title: 'Sweet Bakery', subtitle: 'Pastries and baked goods', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', color: '#E65100' },
];

const COL1 = [...MOCK_TEMPLATES, ...MOCK_TEMPLATES];
const COL2 = [...MOCK_TEMPLATES.slice().reverse(), ...MOCK_TEMPLATES.slice().reverse()];
const COL3 = [...MOCK_TEMPLATES.slice(2), ...MOCK_TEMPLATES.slice(0, 2), ...MOCK_TEMPLATES.slice(2), ...MOCK_TEMPLATES.slice(0, 2)];

function useHeroTokens() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const bg = isDark ? '#0c0e12' : '#f8fafc';
  const bgRgb = isDark ? '12, 14, 18' : '248, 250, 252';

  return useMemo(
    () => ({
      isDark,
      bg,
      /** Veil on top of scrolling cards — solid left, fades right (reference layout). */
      overlayGradient: `linear-gradient(
        105deg,
        ${bg} 0%,
        ${bg} 32%,
        rgba(${bgRgb}, 0.97) 42%,
        rgba(${bgRgb}, 0.82) 52%,
        rgba(${bgRgb}, 0.45) 68%,
        rgba(${bgRgb}, 0.12) 82%,
        transparent 100%
      )`,
      mobileOverlayGradient: `linear-gradient(
        180deg,
        ${bg} 0%,
        ${bg} 55%,
        rgba(${bgRgb}, 0.92) 72%,
        rgba(${bgRgb}, 0.75) 100%
      )`,
      eyebrow: isDark ? 'rgba(255,255,255,0.55)' : theme.palette.text.secondary,
      headline: isDark ? '#fff' : theme.palette.text.primary,
      body: isDark ? 'rgba(255,255,255,0.65)' : theme.palette.text.secondary,
      finePrint: isDark ? 'rgba(255,255,255,0.45)' : theme.palette.text.disabled,
      inputBg: isDark ? '#1a1d24' : '#ffffff',
      inputBorder: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)',
      inputText: isDark ? '#fff' : theme.palette.text.primary,
      inputPlaceholder: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.45)',
      inputShadow: isDark ? 'none' : '0 20px 40px -12px rgba(0,0,0,0.12)',
      cardShadow: isDark
        ? '0 16px 32px -8px rgba(0,0,0,0.5)'
        : '0 16px 32px -8px rgba(0,0,0,0.15)',
    }),
    [isDark, bg, bgRgb, theme.palette.text],
  );
}

export function HeroSection() {
  const navigate = useNavigate();
  const [businessName, setBusinessName] = useState('');
  const t = useHeroTokens();

  const setPendingBusinessName = useSiteStore((s) => s.setPendingBusinessName);

  const handleStart = () => {
    const name = businessName.trim();
    setPendingBusinessName(name || null);
    navigate('/create-project');
  };

  return (
    <Box
      id="hero"
      component="section"
      sx={{
        bgcolor: t.bg,
        color: t.headline,
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: 'auto', md: 'calc(100vh - 70px)' },
        transition: 'background-color 0.3s ease',
      }}
    >
      {/* Layer 1: full-height scrolling cards (background - Desktop only) */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: -48,
          bottom: -48,
          right: 0,
          width: { md: '62%', lg: '58%' },
          zIndex: 0,
          display: { xs: 'none', md: 'flex' },
          gap: { md: 2, lg: 2.5 },
          pr: 0,
          opacity: 1,
          maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 100%), linear-gradient(to bottom, transparent 0%, black 8%, black 92%, transparent 100%)',
          WebkitMaskComposite: 'source-in',
          maskComposite: 'intersect',
        }}
      >
        <ScrollColumn items={COL1} animation={`${scrollUp} 40s linear infinite`} cardShadow={t.cardShadow} />
        <ScrollColumn items={COL2} animation={`${scrollDown} 45s linear infinite`} cardShadow={t.cardShadow} />
        <ScrollColumn
          items={COL3}
          animation={`${scrollUp} 38s linear infinite`}
          cardShadow={t.cardShadow}
          sx={{ display: { xs: 'none', sm: 'flex' } }}
        />
      </Box>

      {/* Layer 2: gradient veil over animation (Desktop only) */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          display: { xs: 'none', md: 'block' },
          background: t.overlayGradient,
          transition: 'background 0.3s ease',
        }}
      />

      {/* Layer 3: copy + CTA on top */}
      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          py: { xs: 5, md: 8 },
          minHeight: { md: 'calc(100vh - 70px)' },
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            maxWidth: { xs: '100%', md: '52%', lg: '48%' },
            position: 'relative',
          }}
        >
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              color: t.eyebrow,
              fontWeight: 600,
              letterSpacing: '0.14em',
              fontSize: '0.7rem',
              mb: { xs: 2, md: 3 },
            }}
          >
            BUSINESS CARD + MINI SITE + FULL WEBSITE
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.75rem', sm: '2.4rem', md: '3.25rem', lg: '3.5rem' },
              lineHeight: { xs: 1.18, md: 1.12 },
              letterSpacing: { xs: '-0.02em', md: '-0.03em' },
              mb: { xs: 2, md: 3 },
              color: t.headline,
              wordBreak: 'break-word',
            }}
          >
            Build your business presence, not just a website.{' '}
              <Box component="span" sx={brandGradientTextSx}>
                In minutes.
              </Box>
          </Typography>

          <Typography
            sx={{
              color: t.body,
              fontSize: { xs: '0.925rem', sm: '1.05rem', md: '1.125rem' },
              lineHeight: 1.65,
              mb: { xs: 3, md: 4 },
              maxWidth: 480,
            }}
          >
            Launch a digital business card, mini site, or full website from one dashboard.
            Enter your business name and pick the format that fits your growth stage.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'stretch',
              gap: { xs: 1.25, sm: 1.5 },
              maxWidth: 520,
              width: '100%',
            }}
          >
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                bgcolor: t.inputBg,
                border: '1.5px solid',
                borderColor: t.inputBorder,
                borderRadius: { xs: '14px', sm: '999px' },
                px: { xs: 2, sm: 2.5 },
                py: 0.5,
                minHeight: { xs: 48, sm: 52 },
                boxShadow: t.inputShadow,
                transition: 'background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                '&:focus-within': {
                  borderColor: '#4f46e5',
                  boxShadow: '0 0 0 3px rgba(79, 70, 229, 0.15)',
                },
              }}
            >
              <InputBase
                placeholder="What's your business called?"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                sx={{
                  flex: 1,
                  fontSize: { xs: '0.9rem', sm: '1rem' },
                  color: t.inputText,
                  '& input::placeholder': { color: t.inputPlaceholder, opacity: 1 },
                }}
              />
            </Box>
            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              onClick={handleStart}
              sx={{
                ...brandGradientCtaSx,
                borderRadius: { xs: '14px', sm: '999px' },
                px: { xs: 3, sm: 4 },
                py: 1.5,
                minHeight: { xs: 48, sm: 52 },
                fontSize: { xs: '0.95rem', sm: '1rem' },
                fontWeight: 800,
                whiteSpace: 'nowrap',
                width: { xs: '100%', sm: 'auto' },
              }}
            >
              Start Free
            </Button>
          </Box>

          <Typography sx={{ mt: 1.5, color: t.finePrint, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
            Free start. Multi-project account. 30 seconds.
          </Typography>

          {/* Mobile Format Badges Strip */}
          <Box
            sx={{
              display: { xs: 'flex', md: 'none' },
              gap: 1,
              mt: 3,
              pt: 2.5,
              mx: { xs: -2, sm: 0 },
              px: { xs: 2, sm: 0 },
              borderTop: '1px solid',
              borderColor: t.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              overflowX: 'auto',
              scrollbarWidth: 'none',
              WebkitOverflowScrolling: 'touch',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {[
              { label: '📇 Digital vCards', desc: 'NFC & QR Ready' },
              { label: '📱 Mini Sites', desc: '1-Page Business Showcase' },
              { label: '🌐 Full Websites', desc: 'Multi-Page Builder' },
            ].map((item, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 1.2,
                  px: 1.6,
                  borderRadius: 3,
                  bgcolor: t.isDark ? 'rgba(255,255,255,0.04)' : '#ffffff',
                  border: '1px solid',
                  borderColor: t.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                  boxShadow: t.isDark ? 'none' : '0 4px 12px rgba(0,0,0,0.04)',
                  flexShrink: 0,
                }}
              >
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 800, color: t.headline, whiteSpace: 'nowrap' }}>
                  {item.label}
                </Typography>
                <Typography sx={{ fontSize: '0.68rem', color: t.body, whiteSpace: 'nowrap', mt: 0.2 }}>
                  {item.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

function ScrollColumn({
  items,
  animation,
  cardShadow,
  sx = {},
}: {
  items: TemplateMock[];
  animation: string;
  cardShadow: string;
  sx?: object;
}) {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        minWidth: 0,
        animation,
        willChange: 'transform',
        ...sx,
      }}
    >
      {items.map((tpl, i) => (
        <TemplateCard key={`${tpl.id}-${i}`} template={tpl} cardShadow={cardShadow} />
      ))}
    </Box>
  );
}

function TemplateCard({ template, cardShadow }: { template: TemplateMock; cardShadow: string }) {
  return (
    <Box
      sx={{
        position: 'relative',
        borderRadius: 4,
        overflow: 'hidden',
        height: { xs: 150, md: 200, lg: 220 },
        width: '100%',
        flexShrink: 0,
        bgcolor: template.color,
        boxShadow: cardShadow,
      }}
    >
      <Box
        component="img"
        src={template.img}
        alt={template.title}
        loading="lazy"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.75,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.15) 100%)',
        }}
      />
      <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, p: 2, zIndex: 1 }}>
        <Typography
          variant="subtitle1"
          fontWeight={700}
          sx={{ color: '#fff', lineHeight: 1.25, fontSize: { xs: '0.9rem', md: '1rem' } }}
        >
          {template.title}
        </Typography>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', display: 'block', mt: 0.25 }}>
          {template.subtitle}
        </Typography>
      </Box>
    </Box>
  );
}
