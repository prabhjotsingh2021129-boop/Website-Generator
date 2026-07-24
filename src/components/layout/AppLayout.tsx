import { useState, useEffect, useMemo } from 'react';
import { AppBar, Box, Toolbar, Container, Button, Stack, IconButton } from '@mui/material';
import { LightMode, DarkMode } from '@mui/icons-material';
import { Outlet, Link as RouterLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/features/auth/AuthContext';
import { AuthModal } from '@/features/auth/AuthModal';
import { AppFooter } from './AppFooter';
import { SiteGenLogo } from '@/components/brand/SiteGenLogo';
import { NavbarLink } from './NavbarLink';
import { MAIN_NAV_LINKS } from './navConfig';
import { useThemeMode } from '@/state/ThemeContext';
import { brandGradientCtaSx } from '@/theme/brandCta';
import { TelegramFab } from '@/components/telegram/TelegramFab';

const NAVBAR_HEIGHT = 72;
const NAV_TRANSITION = '0.5s cubic-bezier(0.4, 0, 0.2, 1)';

function normalizeEmail(value?: string | null): string {
  return (value ?? '').trim().toLowerCase();
}

function normalizePhone(value?: string | null): string {
  return (value ?? '').replace(/\D/g, '');
}

function phoneMatches(actual?: string | null, expected?: string): boolean {
  const a = normalizePhone(actual);
  const e = normalizePhone(expected);
  if (!a || !e) return false;
  return a === e || a.endsWith(e) || e.endsWith(a);
}

export function AppLayout() {
  const { user, logout } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [pastHero, setPastHero] = useState(!isHome);
  const { mode, toggleMode } = useThemeMode();
  const isDark = mode === 'dark';

  const atHeroTop = isHome && !pastHero;
  const showSolidSurface = !atHeroTop;

  useEffect(() => {
    const update = () => {
      if (location.pathname !== '/') {
        setPastHero(true);
        return;
      }
      const hero = document.getElementById('hero');
      if (!hero) {
        setPastHero(false);
        return;
      }
      // Solid nav once the hero has fully cleared the sticky bar
      setPastHero(hero.getBoundingClientRect().bottom <= NAVBAR_HEIGHT);
    };

    update();
    const raf = requestAnimationFrame(update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    const hero = document.getElementById('hero');
    const ro = hero ? new ResizeObserver(update) : null;
    if (hero && ro) ro.observe(hero);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      ro?.disconnect();
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      requestAnimationFrame(() => {
        const hero = document.getElementById('hero');
        if (hero) {
          setPastHero(hero.getBoundingClientRect().bottom <= NAVBAR_HEIGHT);
        }
      });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  const navTokens = useMemo(() => {
    const solidBg = isDark ? 'rgba(12, 14, 18, 0.94)' : 'rgba(255, 255, 255, 0.94)';
    return {
      solidBg,
      color: atHeroTop ? (isDark ? '#fff' : 'text.primary') : isDark ? '#f8fafc' : 'text.primary',
      hoverBg: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
      shadow: showSolidSurface
        ? isDark
          ? '0 4px 30px rgba(0,0,0,0.4)'
          : '0 4px 24px rgba(0,0,0,0.07)'
        : 'none',
    };
  }, [atHeroTop, isDark, showSolidSurface]);

  const iconHoverSx = {
    opacity: 0.85,
    transition: 'opacity 0.2s ease, background-color 0.2s ease',
    '&:hover': { opacity: 1, bgcolor: navTokens.hoverBg },
  };

  const textBtnSx = {
    fontWeight: 600,
    opacity: 0.9,
    color: 'inherit',
    textTransform: 'none' as const,
    transition: 'opacity 0.2s ease, background-color 0.2s ease',
    '&:hover': { opacity: 1, bgcolor: navTokens.hoverBg },
  };

  const isAdminUser = useMemo(() => {
    if (!user) return false;
    const adminEmail = normalizeEmail(import.meta.env.VITE_ADMIN_EMAIL);
    const adminPhone = normalizePhone(import.meta.env.VITE_ADMIN_PHONE);
    const isEmailMatch = adminEmail && normalizeEmail(user.email) === adminEmail;
    const isPhoneMatch = adminPhone && phoneMatches(user.phoneNumber, adminPhone);
    return Boolean(isEmailMatch || isPhoneMatch);
  }, [user]);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'transparent',
          color: navTokens.color,
          boxShadow: navTokens.shadow,
          zIndex: (t) => t.zIndex.drawer + 1,
          transition: `color ${NAV_TRANSITION}, box-shadow ${NAV_TRANSITION}`,
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            bgcolor: navTokens.solidBg,
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            opacity: showSolidSurface ? 1 : 0,
            transition: `opacity ${NAV_TRANSITION}`,
            zIndex: -2,
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '1px',
            background: isDark
              ? 'linear-gradient(90deg, transparent 0%, rgba(79,70,229,0.35) 35%, rgba(236,72,153,0.35) 65%, transparent 100%)'
              : 'linear-gradient(90deg, transparent 0%, rgba(79,70,229,0.25) 35%, rgba(236,72,153,0.25) 65%, transparent 100%)',
            opacity: showSolidSurface ? 1 : 0,
            transition: `opacity ${NAV_TRANSITION}`,
            zIndex: -1,
          },
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ height: 72, gap: 2 }}>
            <SiteGenLogo
              size={38}
              showWordmark
              asLink
              wordmarkSx={atHeroTop && isDark ? { filter: 'brightness(1.12)' } : undefined}
            />

            <Stack
              direction="row"
              spacing={0.25}
              sx={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                display: { xs: 'none', lg: 'flex' },
              }}
            >
              {MAIN_NAV_LINKS.map((item) => (
                <NavbarLink
                  key={item.to}
                  to={item.to}
                  label={item.label}
                  hoverBg={navTokens.hoverBg}
                />
              ))}
            </Stack>

            <Stack
              direction="row"
              spacing={{ xs: 1, sm: 1.5 }}
              sx={{ ml: { xs: 'auto', lg: 0 }, alignItems: 'center' }}
            >
              <Button
                component={RouterLink}
                to="/create-project"
                sx={{
                  ...textBtnSx,
                  display: { xs: 'inline-flex', lg: 'none' },
                  fontSize: '0.85rem',
                }}
              >
                Create Project
              </Button>
              <IconButton onClick={toggleMode} color="inherit" sx={iconHoverSx} aria-label="Toggle theme">
                {isDark ? <LightMode /> : <DarkMode />}
              </IconButton>
              {user && (
                <Button component={RouterLink} to="/dashboard/my-projects" sx={textBtnSx}>
                  My Projects
                </Button>
              )}
              {user && isAdminUser && (
                <Button component={RouterLink} to="/admin" sx={textBtnSx}>
                  Admin
                </Button>
              )}
              {user ? (
                <Button onClick={() => void logout()} sx={textBtnSx}>
                  Logout
                </Button>
              ) : (
                <>
                  <Button onClick={() => setAuthOpen(true)} sx={{ ...textBtnSx, display: { xs: 'none', sm: 'inline-flex' } }}>
                    Sign In
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => setAuthOpen(true)}
                    sx={{
                      ...brandGradientCtaSx,
                      borderRadius: '999px',
                      px: { xs: 2.5, sm: 3 },
                      py: 1,
                      fontSize: { xs: '0.85rem', sm: '0.95rem' },
                    }}
                  >
                    Get Started
                  </Button>
                </>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>
      <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </Box>
      <AppFooter />
      <TelegramFab />
      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => setAuthOpen(false)}
      />
    </Box>
  );
}
