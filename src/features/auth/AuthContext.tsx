import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  FacebookAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithCustomToken,
  signOut,
  type User,
} from 'firebase/auth';
import { firebaseAuth } from './firebaseClient';
import { setApiToken } from '@/services/api/client';
import { syncUser } from '@/services/api/billingApi';
import { sendEmailOtp, verifyEmailOtp } from '@/services/api/authApi';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  loginWithEmailOtp: (email: string) => Promise<void>;
  confirmOtp: (otp: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithFacebook: () => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

let pendingEmail: string | null = null;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const token = await currentUser.getIdToken();
        setApiToken(token);
        await syncUser();
      } else {
        setApiToken(undefined);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      async loginWithEmailOtp(email) {
        await sendEmailOtp(email);
        pendingEmail = email.trim().toLowerCase();
      },
      async confirmOtp(otp) {
        if (!pendingEmail) throw new Error('OTP session not found. Send OTP again from the email step.');
        const customToken = await verifyEmailOtp(pendingEmail, otp);
        await signInWithCustomToken(firebaseAuth, customToken);
        pendingEmail = null;
      },
      async signInWithGoogle() {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(firebaseAuth, provider);
      },
      async signInWithFacebook() {
        const provider = new FacebookAuthProvider();
        provider.addScope('email');
        await signInWithPopup(firebaseAuth, provider);
      },
      async logout() {
        pendingEmail = null;
        await signOut(firebaseAuth);
      },
      async refreshToken() {
        if (!firebaseAuth.currentUser) return null;
        const token = await firebaseAuth.currentUser.getIdToken(true);
        setApiToken(token);
        return token;
      },
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook export alongside provider — safe for Fast Refresh
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
