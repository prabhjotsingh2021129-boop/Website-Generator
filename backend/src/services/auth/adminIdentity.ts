import { env } from '../../config/env.js';
import type { AuthIdentity } from '../../utils/authTypes.js';

function normalizeEmail(value?: string | null): string {
  return (value ?? '').trim().toLowerCase();
}

/** Reduces a phone number to digits so formatting differences do not matter. */
function normalizePhone(value?: string | null): string {
  return (value ?? '').replace(/\D/g, '');
}

/** True when either ADMIN_EMAIL or ADMIN_PHONE is configured. */
export function isAdminConfigured(): boolean {
  return Boolean(normalizeEmail(env.ADMIN_EMAIL) || normalizePhone(env.ADMIN_PHONE));
}

/**
 * Decides whether a verified identity is the configured administrator.
 *
 * Both comparisons are exact. An earlier version accepted a suffix match on the
 * phone number, which let any number ending in the admin's digits (for example the
 * same national number under a different country code) pass the admin check.
 * ADMIN_PHONE must therefore be the full number including country code.
 *
 * The email branch additionally requires a verified address, so a federated provider
 * that asserts an unverified email cannot claim the admin account. Firebase phone
 * numbers are verified by definition, so no equivalent check applies there.
 *
 * @param {AuthIdentity | undefined} identity - Identity decoded from the Firebase ID token
 * @returns {boolean} True only on an exact email or exact phone match
 */
export function isAdminIdentity(identity?: AuthIdentity | null): boolean {
  if (!identity) return false;

  const adminEmail = normalizeEmail(env.ADMIN_EMAIL);
  const adminPhone = normalizePhone(env.ADMIN_PHONE);
  if (!adminEmail && !adminPhone) return false;

  const emailIsAdminAddress = Boolean(adminEmail) && normalizeEmail(identity.email) === adminEmail;
  const matchesEmail = emailIsAdminAddress && identity.emailVerified === true;
  if (emailIsAdminAddress && !matchesEmail) {
    // Otherwise this is an unexplained 403. Sign in again (the OTP flow marks the
    // address verified) or use a provider that asserts a verified email.
    console.warn(
      '[admin] ADMIN_EMAIL matched but the address is not verified; admin access denied.',
    );
  }
  const matchesPhone = Boolean(adminPhone) && normalizePhone(identity.phone) === adminPhone;
  return matchesEmail || matchesPhone;
}
