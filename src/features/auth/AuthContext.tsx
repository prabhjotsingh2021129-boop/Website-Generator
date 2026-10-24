import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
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

/**
 * Whether the signed-in user is the administrator, as reported by the server.
 *
 * `unknown` means the check has not completed or failed — callers must treat it as
 * "ask again", never as a denial, so a slow or unreachable backend does not lock the
 * real admin out of their own dashboard.
 */
export type AdminStatus = 'unknown' | 'yes' | 'no';

interface AuthContextValue {
  user: User | null;
  /** UI gating only; every admin route is enforced separately by requireAdmin. */
  isAdmin: boolean;
  adminStatus: AdminStatus;
  refreshAdminStatus: () => Promise<void>;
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
  const [adminStatus, setAdminStatus] = useState<AdminStatus>('unknown');
  const [loading, setLoading] = useState(true);
  /**
   * Incremented on every auth transition. `onAuthStateChanged` does not await its
   * callback, so a login immediately followed by a logout can leave an earlier
   * syncUser() in flight; without this guard its response would apply to the newer
   * session and show admin UI to a signed-out user.
   */
  const authGeneration = useRef(0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, async (currentUser) => {
      const generation = ++authGeneration.current;
      setUser(currentUser);

      if (!currentUser) {
        setApiToken(undefined);
        setAdminStatus('no');
        setLoading(false);
        return;
      }

      try {
        const token = await currentUser.getIdToken();
        if (generation !== authGeneration.current) return;
        setApiToken(token);

        const synced = await syncUser();
        if (generation !== authGeneration.current) return;
        setAdminStatus(synced?.isAdmin ? 'yes' : 'no');
      } catch {
        if (generation !== authGeneration.current) return;
        // Leave the status unknown rather than denying: the sync may simply have
        // timed out against a cold backend.
        setAdminStatus('unknown');
      } finally {
        if (generation === authGeneration.current) setLoading(false);
      }
    });

    return () => {
      // Invalidate anything still in flight so it cannot apply after unmount.
      authGeneration.current += 1;
      unsubscribe();
    };
  }, []);

  const refreshAdminStatus = useCallback(async () => {
    if (!firebaseAuth.currentUser) {
      setAdminStatus('no');
      return;
    }
    const generation = authGeneration.current;
    try {
      const synced = await syncUser();
      if (generation !== authGeneration.current) return;
      setAdminStatus(synced?.isAdmin ? 'yes' : 'no');
    } catch {
      if (generation !== authGeneration.current) return;
      setAdminStatus('unknown');
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAdmin: adminStatus === 'yes',
      adminStatus,
      refreshAdminStatus,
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
        setAdminStatus('no');
        await signOut(firebaseAuth);
      },
      async refreshToken() {
        if (!firebaseAuth.currentUser) return null;
        const token = await firebaseAuth.currentUser.getIdToken(true);
        setApiToken(token);
        return token;
      },
    }),
    [user, adminStatus, refreshAdminStatus, loading],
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
