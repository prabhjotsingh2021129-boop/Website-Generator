import { useState, useEffect, useMemo } from 'react';
import {
  AppBar,
  Box,
  Toolbar,
  Container,
  Button,
  Stack,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Avatar,
  Typography,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
  Badge,
  Chip,
} from '@mui/material';
import {
  LightMode,
  DarkMode,
  Menu as MenuIcon,
  Close as CloseIcon,
  KeyboardArrowDown as ArrowDownIcon,
  FolderSpecial as FolderIcon,
  AddCircleOutline as AddCircleIcon,
  AdminPanelSettings as AdminIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { Outlet, Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
  const [authOpen, setAuthOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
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

  const isAdminUser = useMemo(() => {
    if (!user) return false;
    const adminEmail = normalizeEmail(import.meta.env.VITE_ADMIN_EMAIL);
    const adminPhone = normalizePhone(import.meta.env.VITE_ADMIN_PHONE);
    const isEmailMatch = adminEmail && normalizeEmail(user.email) === adminEmail;
    const isPhoneMatch = adminPhone && phoneMatches(user.phoneNumber, adminPhone);
    return Boolean(isEmailMatch || isPhoneMatch);
  }, [user]);

  const userDisplayName = useMemo(() => {
    if (!user) return '';
    if (user.email) return user.email.split('@')[0];
    if (user.phoneNumber) return user.phoneNumber;
    return 'User';
  }, [user]);

  const userFullIdentifier = useMemo(() => {
    if (!user) return '';
    return user.email || user.phoneNumber || 'Logged in user';
  }, [user]);

  const userInitial = useMemo(() => {
    return userDisplayName.charAt(0).toUpperCase() || 'U';
  }, [userDisplayName]);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'transparent',
          color: navTokens.color,
          boxShadow: navTokens.shadow,
          zIndex: (t) => t.zIndex.appBar,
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
        <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 4, lg: 5 } }}>
          <Toolbar disableGutters sx={{ height: 72, gap: 2 }}>
            <SiteGenLogo
              size={44}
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
              spacing={{ xs: 0.5, sm: 1.5 }}
              sx={{ ml: { xs: 'auto', lg: 0 }, alignItems: 'center' }}
            >
              <IconButton onClick={toggleMode} color="inherit" sx={iconHoverSx} aria-label="Toggle theme">
                {isDark ? <LightMode /> : <DarkMode />}
              </IconButton>

              <IconButton
                onClick={() => setMobileMenuOpen(true)}
                color="inherit"
                sx={{
                  ...iconHoverSx,
                  display: { xs: 'inline-flex', lg: 'none' },
                }}
                aria-label="Open mobile menu"
              >
                <MenuIcon />
              </IconButton>

              {user ? (
                /* USER PROFILE CHIP (Desktop & Tablet) */
                <Box
                  onClick={(e) => setUserMenuAnchor(e.currentTarget)}
                  sx={{
                    display: { xs: 'none', sm: 'flex' },
                    alignItems: 'center',
                    gap: 1.2,
                    pl: 0.8,
                    pr: 1.5,
                    py: 0.6,
                    borderRadius: '999px',
                    border: '1px solid',
                    borderColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)',
                    bgcolor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.85)',
                    backdropFilter: 'blur(12px)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isDark ? '0 4px 14px rgba(0,0,0,0.3)' : '0 4px 14px rgba(0,0,0,0.06)',
                    '&:hover': {
                      borderColor: '#4f46e5',
                      bgcolor: isDark ? 'rgba(255,255,255,0.1)' : '#ffffff',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    variant="dot"
                    sx={{
                      '& .MuiBadge-badge': {
                        bgcolor: '#10b981',
                        boxShadow: `0 0 0 2px ${isDark ? '#0c0e12' : '#ffffff'}`,
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        fontSize: '0.88rem',
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, #4f46e5 0%, #a855f7 100%)',
                        color: '#ffffff',
                        boxShadow: '0 2px 8px rgba(79, 70, 229, 0.4)',
                      }}
                    >
                      {userInitial}
                    </Avatar>
                  </Badge>
                  <Box sx={{ minWidth: 0, maxWidth: 140 }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 800,
                        fontSize: '0.82rem',
                        lineHeight: 1.2,
                        color: navTokens.color,
                      }}
                      noWrap
                    >
                      {userDisplayName}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        display: 'block',
                        fontSize: '0.66rem',
                        color: isAdminUser ? '#ec4899' : '#10b981',
                        fontWeight: 700,
                        lineHeight: 1.1,
                      }}
                    >
                      {isAdminUser ? 'Super Admin' : 'Pro Account'}
                    </Typography>
                  </Box>
                  <ArrowDownIcon sx={{ fontSize: 18, color: 'text.secondary', ml: -0.5 }} />
                </Box>
              ) : (
                <>
                  <Button onClick={() => setAuthOpen(true)} sx={{ fontWeight: 600, color: 'inherit', textTransform: 'none', display: { xs: 'none', sm: 'inline-flex' } }}>
                    Sign In
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => setAuthOpen(true)}
                    sx={{
                      ...brandGradientCtaSx,
                      borderRadius: '999px',
                      px: { xs: 2, sm: 3 },
                      py: 0.8,
                      fontSize: { xs: '0.82rem', sm: '0.95rem' },
                      display: { xs: 'none', sm: 'inline-flex' },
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

      {/* USER PROFILE DROPDOWN MENU */}
      <Menu
        anchorEl={userMenuAnchor}
        open={Boolean(userMenuAnchor)}
        onClose={() => setUserMenuAnchor(null)}
        PaperProps={{
          sx: {
            mt: 1.5,
            width: 260,
            borderRadius: 4,
            bgcolor: isDark ? '#0c0e12' : '#ffffff',
            color: isDark ? '#ffffff' : '#0f172a',
            border: '1px solid',
            borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)',
            boxShadow: isDark
              ? '0 20px 40px -10px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)'
              : '0 20px 40px -10px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
            p: 1,
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* User Card Header inside Dropdown */}
        <Box sx={{ p: 1.5, mb: 1, borderRadius: 3, bgcolor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)' }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar
              sx={{
                width: 40,
                height: 40,
                fontWeight: 800,
                background: 'linear-gradient(135deg, #4f46e5 0%, #a855f7 100%)',
                color: '#ffffff',
                boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
              }}
            >
              {userInitial}
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="subtitle2" fontWeight={800} noWrap sx={{ color: 'text.primary', lineHeight: 1.2 }}>
                {userDisplayName}
              </Typography>
              <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', fontSize: '0.72rem' }}>
                {userFullIdentifier}
              </Typography>
              <Chip
                label={isAdminUser ? 'SUPER ADMIN' : 'PRO ACCOUNT'}
                size="small"
                sx={{
                  mt: 0.5,
                  height: 18,
                  fontSize: '0.62rem',
                  fontWeight: 800,
                  bgcolor: isAdminUser ? 'rgba(236,72,153,0.15)' : 'rgba(16,185,129,0.15)',
                  color: isAdminUser ? '#ec4899' : '#10b981',
                  border: '1px solid',
                  borderColor: isAdminUser ? 'rgba(236,72,153,0.3)' : 'rgba(16,185,129,0.3)',
                }}
              />
            </Box>
          </Stack>
        </Box>

        <MenuItem
          onClick={() => {
            setUserMenuAnchor(null);
            navigate('/dashboard/my-projects');
          }}
          sx={{ borderRadius: 2, py: 1 }}
        >
          <ListItemIcon sx={{ color: '#4f46e5', minWidth: 32 }}>
            <FolderIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="My Projects" primaryTypographyProps={{ fontWeight: 700, fontSize: '0.88rem' }} />
        </MenuItem>

        <MenuItem
          onClick={() => {
            setUserMenuAnchor(null);
            navigate('/create-project');
          }}
          sx={{ borderRadius: 2, py: 1 }}
        >
          <ListItemIcon sx={{ color: '#ec4899', minWidth: 32 }}>
            <AddCircleIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Create New Project" primaryTypographyProps={{ fontWeight: 700, fontSize: '0.88rem' }} />
        </MenuItem>

        {isAdminUser && (
          <MenuItem
            onClick={() => {
              setUserMenuAnchor(null);
              navigate('/admin');
            }}
            sx={{ borderRadius: 2, py: 1 }}
          >
            <ListItemIcon sx={{ color: '#f59e0b', minWidth: 32 }}>
              <AdminIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Admin Console" primaryTypographyProps={{ fontWeight: 700, fontSize: '0.88rem' }} />
          </MenuItem>
        )}

        <Divider sx={{ my: 1 }} />

        <MenuItem
          onClick={() => {
            setUserMenuAnchor(null);
            void logout();
          }}
          sx={{ borderRadius: 2, py: 1, color: '#ef4444' }}
        >
          <ListItemIcon sx={{ color: '#ef4444', minWidth: 32 }}>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Sign Out" primaryTypographyProps={{ fontWeight: 700, fontSize: '0.88rem' }} />
        </MenuItem>
      </Menu>

      {/* MOBILE NAVIGATION DRAWER */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        PaperProps={{
          sx: {
            width: { xs: '85vw', sm: 300 },
            maxWidth: 320,
            bgcolor: isDark ? '#0c0e12' : '#ffffff',
            color: isDark ? '#ffffff' : '#0f172a',
            p: { xs: 2, sm: 2.5 },
          },
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
          <SiteGenLogo size={32} showWordmark />
          <IconButton
            onClick={() => setMobileMenuOpen(false)}
            color="inherit"
            sx={{
              bgcolor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
              '&:hover': {
                bgcolor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
              },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>

        {/* User Card in Mobile Drawer */}
        {user && (
          <Box
            sx={{
              p: 2,
              mb: 2.5,
              borderRadius: 4,
              bgcolor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                variant="dot"
                sx={{
                  '& .MuiBadge-badge': {
                    bgcolor: '#10b981',
                    boxShadow: `0 0 0 2px ${isDark ? '#0c0e12' : '#ffffff'}`,
                  },
                }}
              >
                <Avatar
                  sx={{
                    width: 42,
                    height: 42,
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #4f46e5 0%, #a855f7 100%)',
                    color: '#ffffff',
                    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
                  }}
                >
                  {userInitial}
                </Avatar>
              </Badge>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography variant="subtitle2" fontWeight={800} noWrap sx={{ color: 'text.primary', lineHeight: 1.2 }}>
                  {userDisplayName}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', fontSize: '0.72rem', mt: 0.2 }}>
                  {userFullIdentifier}
                </Typography>
                <Chip
                  label={isAdminUser ? 'SUPER ADMIN' : 'PRO ACCOUNT'}
                  size="small"
                  sx={{
                    mt: 0.5,
                    height: 18,
                    fontSize: '0.62rem',
                    fontWeight: 800,
                    bgcolor: isAdminUser ? 'rgba(236,72,153,0.15)' : 'rgba(16,185,129,0.15)',
                    color: isAdminUser ? '#ec4899' : '#10b981',
                    border: '1px solid',
                    borderColor: isAdminUser ? 'rgba(236,72,153,0.3)' : 'rgba(16,185,129,0.3)',
                  }}
                />
              </Box>
            </Stack>
          </Box>
        )}
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton
              component={RouterLink}
              to="/create-project"
              onClick={() => setMobileMenuOpen(false)}
              sx={{ borderRadius: 3, my: 0.5, bgcolor: 'rgba(79, 70, 229, 0.1)', color: '#4f46e5' }}
            >
              <ListItemText primary="Create Project" primaryTypographyProps={{ fontWeight: 800 }} />
            </ListItemButton>
          </ListItem>

          {MAIN_NAV_LINKS.filter((item) => item.to !== '/create-project').map((item) => (
            <ListItem disablePadding key={item.to}>
              <ListItemButton
                component={RouterLink}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                sx={{ borderRadius: 3, my: 0.25 }}
              >
                <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 600 }} />
              </ListItemButton>
            </ListItem>
          ))}

          {user && (
            <ListItem disablePadding>
              <ListItemButton
                component={RouterLink}
                to="/dashboard/my-projects"
                onClick={() => setMobileMenuOpen(false)}
                sx={{ borderRadius: 3, my: 0.25 }}
              >
                <ListItemText primary="My Projects" primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
            </ListItem>
          )}

          {user && isAdminUser && (
            <ListItem disablePadding>
              <ListItemButton
                component={RouterLink}
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                sx={{ borderRadius: 3, my: 0.25 }}
              >
                <ListItemText primary="Admin Control" primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
            </ListItem>
          )}

          {user ? (
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  setMobileMenuOpen(false);
                  void logout();
                }}
                sx={{ borderRadius: 3, my: 0.5, color: '#ef4444' }}
              >
                <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
            </ListItem>
          ) : (
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthOpen(true);
                }}
                sx={{ borderRadius: 3, my: 0.5 }}
              >
                <ListItemText primary="Sign In" primaryTypographyProps={{ fontWeight: 700 }} />
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Drawer>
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
