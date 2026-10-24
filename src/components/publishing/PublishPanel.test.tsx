import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { getSampleConfig } from '@/data/sampleData';
import { sanitizeProjectConfigByType } from '@/services/projectConfigSanitizer';
import { useSiteStore } from '@/state/useSiteStore';
import { PublishPanel } from './PublishPanel';

const state = vi.hoisted(() => ({
  user: null as { uid: string } | null,
  slugStatus: 'available',
}));
const api = vi.hoisted(() => ({
  createProjectFromConfig: vi.fn(),
  saveProjectDraftFromConfig: vi.fn(),
  updateProjectFromConfig: vi.fn(),
  getEntitlement: vi.fn(),
  publishProject: vi.fn(),
  getProjectById: vi.fn(),
}));
vi.mock('@/services/api/billingApi', () => api);
vi.mock('@/features/auth/AuthContext', () => ({ useAuth: () => ({ user: state.user }) }));
vi.mock('@/hooks/useProjectSlug', () => ({
  useProjectSlug: () => ({
    slug: 'my-business',
    status: state.slugStatus,
    isReady: state.slugStatus === 'available',
    errorMessage: null,
  }),
}));
vi.mock('./ProjectSlugField', () => ({ ProjectSlugField: () => null }));
vi.mock('@/features/auth/AuthModal', () => ({
  AuthModal: ({
    open,
    onSuccess,
    onClose,
  }: {
    open: boolean;
    onSuccess: () => void;
    onClose: () => void;
  }) =>
    open ? (
      <>
        <button
          onClick={() => {
            state.user = { uid: 'test-user' };
            onSuccess();
            onClose();
          }}
        >
          Complete login
        </button>
        <button onClick={onClose}>Cancel login</button>
      </>
    ) : null,
}));
vi.mock('@/features/payment/PaymentDialog', () => ({
  PaymentDialog: ({ open }: { open: boolean }) => (open ? <div>Payment required</div> : null),
}));

describe('publishing actions', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    state.user = { uid: 'test-user' };
    state.slugStatus = 'available';
    useSiteStore.getState().reset();
    useSiteStore.getState().setBusinessType('salon');
    api.createProjectFromConfig.mockResolvedValue({ _id: 'project-1' });
    api.saveProjectDraftFromConfig.mockResolvedValue({});
    api.updateProjectFromConfig.mockResolvedValue({});
    api.getEntitlement.mockResolvedValue({ status: 'active' });
    api.publishProject.mockResolvedValue({ liveUrl: 'https://example.com/site/my-business' });
  });
  it('retries a failed draft save without publishing', async () => {
    useSiteStore.getState().setServerProjectId('saved-project');
    api.saveProjectDraftFromConfig.mockRejectedValueOnce(new Error('Temporary failure'));
    render(<PublishPanel onSuccess={vi.fn()} onError={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Save as Draft' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Retry' }));
    await waitFor(() => expect(api.saveProjectDraftFromConfig).toHaveBeenCalledTimes(2));
    expect(api.publishProject).not.toHaveBeenCalled();
    expect(api.getEntitlement).not.toHaveBeenCalled();
  });
  afterEach(cleanup);

  it.each(['business-card', 'mini-site'] as const)(
    'saves an existing %s without requiring website-only fields',
    async (projectType) => {
      useSiteStore
        .getState()
        .setConfig(sanitizeProjectConfigByType({ ...getSampleConfig('salon'), projectType }));
      useSiteStore.getState().setServerProjectId('saved-project');
      render(<PublishPanel onSuccess={vi.fn()} onError={vi.fn()} />);
      fireEvent.click(screen.getByRole('button', { name: 'Save as Draft' }));
      await waitFor(() => expect(api.saveProjectDraftFromConfig).toHaveBeenCalled());
      expect(api.saveProjectDraftFromConfig.mock.calls[0][1].projectType).toBe(projectType);
      expect(api.publishProject).not.toHaveBeenCalled();
      expect(api.getEntitlement).not.toHaveBeenCalled();
    },
  );

  it('resumes saving a draft after login instead of starting checkout or publishing', async () => {
    state.user = null;
    render(<PublishPanel onSuccess={vi.fn()} onError={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Save as Draft' }));
    fireEvent.click(screen.getByRole('button', { name: 'Complete login' }));
    await waitFor(() => expect(api.saveProjectDraftFromConfig).toHaveBeenCalledTimes(1));
    expect(api.getEntitlement).not.toHaveBeenCalled();
    expect(api.publishProject).not.toHaveBeenCalled();
  });

  it('does not resume a cancelled login action after signing in elsewhere', async () => {
    state.user = null;
    const props = { onSuccess: vi.fn(), onError: vi.fn() };
    const view = render(<PublishPanel {...props} />);
    fireEvent.click(screen.getByRole('button', { name: 'Save as Draft' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancel login' }));
    state.user = { uid: 'later-login' };
    view.rerender(<PublishPanel {...props} />);
    expect(api.createProjectFromConfig).not.toHaveBeenCalled();
    expect(api.saveProjectDraftFromConfig).not.toHaveBeenCalled();
  });

  it('keeps the paid publishing flow working', async () => {
    render(<PublishPanel onSuccess={vi.fn()} onError={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Publish & Get Live Link' }));
    await waitFor(() => expect(api.publishProject).toHaveBeenCalledWith('project-1'));
    expect(screen.getByRole('link', { name: 'Open Live Site' }).getAttribute('href')).toBe(
      'https://example.com/site/my-business',
    );
    expect(screen.getByRole('button', { name: 'Download QR' })).toBeDefined();
  });

  it('still opens payment when publishing without an active entitlement', async () => {
    api.getEntitlement.mockResolvedValue(null);
    render(<PublishPanel onSuccess={vi.fn()} onError={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'Publish & Get Live Link' }));
    await screen.findByText('Payment required');
    expect(api.publishProject).not.toHaveBeenCalled();
  });
});
