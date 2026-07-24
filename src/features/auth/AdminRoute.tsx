import { Navigate } from 'react-router-dom';
import { CircularProgress, Box } from '@mui/material';
import { useAuth } from './AuthContext';

function normalizeEmail(value?: string | null): string {
  return (value ?? '').trim().toLowerCase();
}

function normalizePhone(value?: string | null): string {
  return (value ?? '').replace(/\D/g, '');
}

function phoneMatches(actual?: string | null, expected?: string | null): boolean {
  const a = normalizePhone(actual);
  const e = normalizePhone(expected);
  if (!a || !e) return false;
  return a === e || a.endsWith(e) || e.endsWith(a);
}

export function AdminRoute({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <Box sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }
  if (!user) return <Navigate to="/" replace />;

  const adminEmail = normalizeEmail(import.meta.env.VITE_ADMIN_EMAIL);
  const adminPhone = normalizePhone(import.meta.env.VITE_ADMIN_PHONE);
  const isAdminEmail = adminEmail && normalizeEmail(user.email) === adminEmail;
  const isAdminPhone = adminPhone && phoneMatches(user.phoneNumber, adminPhone);
  if (!isAdminEmail && !isAdminPhone) return <Navigate to="/dashboard/my-projects" replace />;

  return children;
}
