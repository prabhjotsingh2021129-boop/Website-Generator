import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';

type AuthCallback = (user: { uid: string; getIdToken: () => Promise<string> } | null) => void;

const firebase = vi.hoisted(() => ({
  currentUser: null as { uid: string } | null,
  callback: null as AuthCallback | null,
}));
const api = vi.hoisted(() => ({ syncUser: vi.fn(), setApiToken: vi.fn() }));

vi.mock('./firebaseClient', () => ({
  get firebaseAuth() {
    return firebase;
  },
}));
vi.mock('firebase/auth', () => ({
  onAuthStateChanged: (_auth: unknown, cb: AuthCallback) => {
    firebase.callback = cb;
    return () => {
      firebase.callback = null;
    };
  },
  signOut: vi.fn(async () => undefined),
  signInWithCustomToken: vi.fn(),
  signInWithPopup: vi.fn(),
  GoogleAuthProvider: class {},
  FacebookAuthProvider: class {
    addScope() {}
  },
}));
vi.mock('@/services/api/client', () => ({ setApiToken: api.setApiToken }));
vi.mock('@/services/api/billingApi', () => ({ syncUser: api.syncUser }));
vi.mock('@/services/api/authApi', () => ({ sendEmailOtp: vi.fn(), verifyEmailOtp: vi.fn() }));

function Probe() {
  const { isAdmin, adminStatus, loading } = useAuth();
  return (
    <div>
      <span data-testid="isAdmin">{String(isAdmin)}</span>
      <span data-testid="adminStatus">{adminStatus}</span>
      <span data-testid="loading">{String(loading)}</span>
    </div>
  );
}

const signedInUser = { uid: 'user-1', getIdToken: async () => 'token-1' };

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

beforeEach(() => {
  firebase.currentUser = null;
  firebase.callback = null;
  api.syncUser.mockReset();
  api.setApiToken.mockReset();
});

afterEach(cleanup);

describe('AuthProvider admin status', () => {
  it('reports admin when the server says so', async () => {
    api.syncUser.mockResolvedValue({ isAdmin: true });
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    await act(async () => {
      firebase.callback?.(signedInUser);
    });

    await waitFor(() => expect(screen.getByTestId('adminStatus').textContent).toBe('yes'));
    expect(screen.getByTestId('isAdmin').textContent).toBe('true');
  });

  it('ignores a syncUser response that lands after the user signed out', async () => {
    // Regression: onAuthStateChanged does not await its callback, so an in-flight
    // admin check from the previous session could apply to a signed-out one.
    const pending = deferred<{ isAdmin: boolean }>();
    api.syncUser.mockReturnValue(pending.promise);

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    await act(async () => {
      firebase.callback?.(signedInUser);
    });

    await act(async () => {
      firebase.callback?.(null);
    });
    expect(screen.getByTestId('adminStatus').textContent).toBe('no');

    await act(async () => {
      pending.resolve({ isAdmin: true });
      await pending.promise;
    });

    expect(screen.getByTestId('adminStatus').textContent).toBe('no');
    expect(screen.getByTestId('isAdmin').textContent).toBe('false');
  });

  it('leaves the status unknown when the admin check fails, rather than denying', async () => {
    // A cold backend must not look like a revoked admin account.
    api.syncUser.mockRejectedValue(new Error('timeout of 20000ms exceeded'));

    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    await act(async () => {
      firebase.callback?.(signedInUser);
    });

    await waitFor(() => expect(screen.getByTestId('loading').textContent).toBe('false'));
    expect(screen.getByTestId('adminStatus').textContent).toBe('unknown');
    expect(screen.getByTestId('isAdmin').textContent).toBe('false');
  });

  it('clears the API token and admin status on sign-out', async () => {
    api.syncUser.mockResolvedValue({ isAdmin: true });
    render(
      <AuthProvider>
        <Probe />
      </AuthProvider>,
    );

    await act(async () => {
      firebase.callback?.(signedInUser);
    });
    await waitFor(() => expect(screen.getByTestId('adminStatus').textContent).toBe('yes'));

    await act(async () => {
      firebase.callback?.(null);
    });

    expect(screen.getByTestId('adminStatus').textContent).toBe('no');
    expect(api.setApiToken).toHaveBeenLastCalledWith(undefined);
  });
});
