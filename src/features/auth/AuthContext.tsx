import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ConfirmationResult,
  onAuthStateChanged,
  signInWithPhoneNumber,
  signOut,
  type User,
  RecaptchaVerifier,
} from 'firebase/auth';
import { firebaseAuth } from './firebaseClient';
import { setApiToken } from '@/services/api/client';
import { syncUser } from '@/services/api/billingApi';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  loginWithPhoneOtp: (phone: string) => Promise<void>;
  confirmOtp: (otp: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

let confirmationResult: ConfirmationResult | null = null;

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
      async loginWithPhoneOtp(phone) {
        if (!window.recaptchaVerifier) {
          window.recaptchaVerifier = new RecaptchaVerifier(firebaseAuth, 'recaptcha-container', {
            size: 'invisible',
          });
        }
        confirmationResult = await signInWithPhoneNumber(
          firebaseAuth,
          phone,
          window.recaptchaVerifier,
        );
      },
      async confirmOtp(otp) {
        if (!confirmationResult) throw new Error('OTP session not found');
        await confirmationResult.confirm(otp);
      },
      async logout() {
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

  return (
    <AuthContext.Provider value={value}>
      {children}
      <div id="recaptcha-container" />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
  }
}

