import { Button } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';

function isNavActive(pathname: string, hash: string, to: string): boolean {
  const [path, linkHash] = to.split('#');
  const targetPath = path || '/';
  if (linkHash) {
    return pathname === targetPath && hash === `#${linkHash}`;
  }
  // Path-only links (e.g. Home): active only when there is no hash on the same page
  return pathname === targetPath && hash === '';
}

export function NavbarLink({
  to,
  label,
  hoverBg,
}: {
  to: string;
  label: string;
  hoverBg: string;
}) {
  const { pathname, hash } = useLocation();
  const active = isNavActive(pathname, hash, to);

  return (
    <Button
      component={RouterLink}
      to={to}
      sx={{
        color: 'inherit',
        fontWeight: active ? 700 : 500,
        fontSize: '0.9rem',
        px: 1.75,
        py: 0.85,
        borderRadius: 2,
        textTransform: 'none',
        letterSpacing: '0.01em',
        position: 'relative',
        opacity: active ? 1 : 0.82,
        transition: 'opacity 0.2s ease, background-color 0.2s ease',
        '&::after': active
          ? {
              content: '""',
              position: 'absolute',
              bottom: 6,
              left: '18%',
              right: '18%',
              height: 2,
              borderRadius: 1,
              background: 'linear-gradient(90deg, #4f46e5, #ec4899)',
            }
          : {},
        '&:hover': {
          opacity: 1,
          bgcolor: hoverBg,
        },
      }}
    >
      {label}
    </Button>
  );
}
