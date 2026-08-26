// biome-ignore lint/style/noRestrictedImports: reason — load persisted draft slug + debounced availability polling
import { useCallback, useEffect, useRef, useState } from 'react';
import { checkProjectSlug, getProjectById } from '@/services/api/billingApi';
import {
  getSlugErrorMessage,
  isValidSlugFormat,
  normalizeSlugInput,
  type TSlugUnavailableReason,
} from '@/utils/slugify';

export type TProjectSlugStatus =
  | 'idle'
  | 'checking'
  | 'available'
  | 'taken'
  | 'reserved'
  | 'invalid'
  | 'check_failed'
  | 'locked';

export interface IUseProjectSlugOptions {
  businessName: string;
  projectId: string | null;
  isAuthenticated: boolean;
}

export interface IUseProjectSlugResult {
  slug: string;
  displaySlug: string;
  setSlug: (value: string) => void;
  status: TProjectSlugStatus;
  errorMessage: string | null;
  isReady: boolean;
  previewUrl: string;
}

const DEBOUNCE_MS = 400;

/**
 * Manages project slug input with default-from-business-name, availability checks, and post-payment lock.
 *
 * @param {IUseProjectSlugOptions} options - Hook configuration
 * @returns {IUseProjectSlugResult} Slug state and validation helpers
 */
export function useProjectSlug({
  businessName,
  projectId,
  isAuthenticated,
}: IUseProjectSlugOptions): IUseProjectSlugResult {
  const [slugTouched, setSlugTouched] = useState(false);
  const [customSlug, setCustomSlug] = useState('');
  const [slugLocked, setSlugLocked] = useState(false);
  const [status, setStatus] = useState<TProjectSlugStatus>('idle');
  const [serverReason, setServerReason] = useState<TSlugUnavailableReason | undefined>();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestIdRef = useRef(0);
  const hydratedProjectIdRef = useRef<string | null>(null);

  const suggestedSlug = normalizeSlugInput(businessName) || 'project';
  const slug = slugTouched ? normalizeSlugInput(customSlug) : suggestedSlug;
  const displaySlug = slugTouched ? customSlug : suggestedSlug;
  const previewUrl =
    slug.length >= 2 ? `${window.location.origin}/site/${slug}` : `${window.location.origin}/site/`;

  const runAvailabilityCheck = useCallback(
    (candidate: string, excludeProjectId?: string) => {
      const format = isValidSlugFormat(candidate);
      if (!format.valid) {
        setStatus(format.reason === 'reserved' ? 'reserved' : 'invalid');
        setServerReason(format.reason);
        return;
      }

      if (!isAuthenticated) {
        setStatus('available');
        setServerReason(undefined);
        return;
      }

      const requestId = requestIdRef.current + 1;
      requestIdRef.current = requestId;
      setStatus('checking');
      setServerReason(undefined);

      void checkProjectSlug(format.slug, excludeProjectId)
        .then((result) => {
          if (requestIdRef.current !== requestId) return;
          if (result.available) {
            setStatus('available');
            setServerReason(undefined);
            return;
          }
          setStatus(result.reason ?? 'taken');
          setServerReason(result.reason);
        })
        .catch(() => {
          if (requestIdRef.current !== requestId) return;
          setStatus('check_failed');
          setServerReason(undefined);
        });
    },
    [isAuthenticated],
  );

  useEffect(() => {
    if (!projectId || hydratedProjectIdRef.current === projectId) return;
    hydratedProjectIdRef.current = projectId;

    void getProjectById(projectId)
      .then((project) => {
        if (project.slug) {
          setCustomSlug(String(project.slug));
          setSlugTouched(true);
        }
        if (project.paymentStatus === 'paid') {
          setSlugLocked(true);
        }
      })
      .catch(() => {
        // keep default from business name
      });
  }, [projectId]);

  useEffect(() => {
    if (slugLocked) {
      setStatus('locked');
      return;
    }

    const format = isValidSlugFormat(slug);
    if (!format.valid) {
      setStatus(format.reason === 'reserved' ? 'reserved' : 'invalid');
      setServerReason(format.reason);
      return;
    }

    setStatus('checking');
    setServerReason(undefined);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      runAvailabilityCheck(slug, projectId ?? undefined);
    }, DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [slug, slugLocked, projectId, runAvailabilityCheck]);

  const setSlug = (value: string) => {
    setSlugTouched(true);
    setCustomSlug(value.toLowerCase().replace(/[^a-z0-9-]/g, ''));
  };

  const errorMessage =
    slugLocked
      ? 'URL locked after payment'
      : status === 'check_failed'
        ? 'Could not verify availability — make sure you are logged in and the server is running'
        : status === 'available' || status === 'checking' || status === 'idle'
          ? null
          : getSlugErrorMessage(serverReason ?? (status as TSlugUnavailableReason));

  const formatCheck = isValidSlugFormat(slug);
  const isReady =
    slugLocked ||
    (formatCheck.valid &&
      (status === 'available' ||
        status === 'check_failed' ||
        (!isAuthenticated && status !== 'taken')));

  return {
    slug,
    displaySlug,
    setSlug,
    status,
    errorMessage,
    isReady,
    previewUrl,
  };
}
