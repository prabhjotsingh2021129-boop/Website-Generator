import crypto from 'crypto';
import { afterEach, describe, expect, it } from 'vitest';
import type { Request } from 'express';
import { env } from '../src/config/env.js';
import { timingSafeEqualString } from '../src/utils/timingSafeCompare.js';
import {
  isDangerousUrl,
  safeEmbedUrl,
  safeLinkUrl,
  sanitizeStoredSocial,
  sanitizeStoredUrl,
} from '../src/utils/safeUrl.js';
import { isAdminIdentity } from '../src/services/auth/adminIdentity.js';
import { verifyTelegramWebhookSecret } from '../src/services/telegram/telegramApi.js';
import { verifyWebhookSignature as verifyWhatsappSignature } from '../src/services/whatsapp/whatsappApi.js';
import { clientIpKey } from '../src/middleware/rateLimiter.js';
import { sanitizeProjectConfigByType } from '../src/services/projectService.js';

const originalEnv = {
  ADMIN_EMAIL: env.ADMIN_EMAIL,
  ADMIN_PHONE: env.ADMIN_PHONE,
  TELEGRAM_WEBHOOK_SECRET: env.TELEGRAM_WEBHOOK_SECRET,
  WHATSAPP_APP_SECRET: env.WHATSAPP_APP_SECRET,
};

afterEach(() => {
  Object.assign(env, originalEnv);
});

function reqWithIp(ip: string): Request {
  return { ip } as Request;
}

describe('timingSafeEqualString', () => {
  it('matches identical strings and rejects everything else', () => {
    expect(timingSafeEqualString('abc123', 'abc123')).toBe(true);
    expect(timingSafeEqualString('abc123', 'abc124')).toBe(false);
    expect(timingSafeEqualString('abc', 'abcdef')).toBe(false);
  });

  it('rejects absent or empty values instead of treating them as equal', () => {
    expect(timingSafeEqualString(undefined, undefined)).toBe(false);
    expect(timingSafeEqualString('', '')).toBe(false);
    expect(timingSafeEqualString(null, 'secret')).toBe(false);
    expect(timingSafeEqualString('secret', undefined)).toBe(false);
  });
});

describe('safe URL guards', () => {
  it('flags only script-bearing schemes as dangerous', () => {
    // `new URL('javascript:alert(1)')` parses successfully, which is why zod's
    // .url() is not sufficient on its own.
    expect(isDangerousUrl('javascript:alert(1)')).toBe(true);
    expect(isDangerousUrl('JavaScript:alert(1)')).toBe(true);
    expect(isDangerousUrl('  javascript:alert(1)  ')).toBe(true);
    expect(isDangerousUrl('data:text/html,<script>alert(1)</script>')).toBe(true);
    expect(isDangerousUrl('vbscript:msgbox(1)')).toBe(true);
  });

  it('treats ordinary, relative and empty values as safe', () => {
    expect(isDangerousUrl('https://example.com/page')).toBe(false);
    expect(isDangerousUrl('http://example.com')).toBe(false);
    expect(isDangerousUrl('instagram.com/acme')).toBe(false);
    expect(isDangerousUrl('//cdn.example.com/x')).toBe(false);
    expect(isDangerousUrl('')).toBe(false);
    expect(isDangerousUrl(undefined)).toBe(false);
    expect(isDangerousUrl(null)).toBe(false);
  });

  it('neutralises a dangerous stored value to an empty string, not undefined', () => {
    // Keeping the field a string protects the Mixed-typed round trip to the browser.
    expect(sanitizeStoredUrl('javascript:alert(1)')).toBe('');
  });

  it('leaves every non-dangerous stored value untouched', () => {
    expect(sanitizeStoredUrl('')).toBe('');
    expect(sanitizeStoredUrl(null)).toBe(null);
    expect(sanitizeStoredUrl(undefined)).toBe(undefined);
    expect(sanitizeStoredUrl('instagram.com/acme')).toBe('instagram.com/acme');
    expect(sanitizeStoredUrl('https://example.com')).toBe('https://example.com');
    expect(sanitizeStoredUrl(42)).toBe(42);
  });

  it('preserves the shape of a social object while neutralising unsafe entries', () => {
    expect(
      sanitizeStoredSocial({
        facebook: 'https://facebook.com/acme',
        instagram: 'javascript:alert(1)',
        youtube: '',
        tiktok: null,
      }),
    ).toEqual({
      facebook: 'https://facebook.com/acme',
      instagram: '',
      youtube: '',
      tiktok: null,
    });
  });

  it('passes a non-object social value straight through', () => {
    // Returning undefined here would blank whatever was stored.
    expect(sanitizeStoredSocial(undefined)).toBe(undefined);
    expect(sanitizeStoredSocial(null)).toBe(null);
    expect(sanitizeStoredSocial('nonsense')).toBe('nonsense');
  });

  it('refuses to render a dangerous or empty href', () => {
    expect(safeLinkUrl('javascript:alert(1)')).toBeUndefined();
    expect(safeLinkUrl('')).toBeUndefined();
    expect(safeLinkUrl(undefined)).toBeUndefined();
    expect(safeLinkUrl('https://example.com')).toBe('https://example.com');
    // A relative link is harmless in an href and must keep working.
    expect(safeLinkUrl('instagram.com/acme')).toBe('instagram.com/acme');
  });

  it('only renders an absolute https iframe src', () => {
    expect(safeEmbedUrl('https://www.google.com/maps/embed?pb=x')).toBe(
      'https://www.google.com/maps/embed?pb=x',
    );
    expect(safeEmbedUrl('http://www.google.com/maps/embed?pb=x')).toBeUndefined();
    expect(safeEmbedUrl('javascript:alert(1)')).toBeUndefined();
    expect(safeEmbedUrl('maps/embed')).toBeUndefined();
  });
});

describe('sanitizeProjectConfigByType', () => {
  it('strips javascript: URLs from a saved config', () => {
    const sanitized = sanitizeProjectConfigByType(
      {
        businessName: 'Acme',
        googleMapsLink: 'javascript:alert(document.cookie)',
        mapEmbedUrl: 'javascript:alert(1)',
        social: { facebook: 'javascript:alert(1)', instagram: 'https://instagram.com/acme' },
      },
      'website',
    );

    expect(sanitized.googleMapsLink).toBe('');
    expect(sanitized.mapEmbedUrl).toBe('');
    expect(sanitized.social).toEqual({ facebook: '', instagram: 'https://instagram.com/acme' });
    expect(sanitized.businessName).toBe('Acme');
  });

  it('does not destroy empty, absent or relative links on an ordinary save', () => {
    // Regression: an allowlist-style sanitiser turned '' and scheme-less links into
    // undefined, silently deleting customer data on every save.
    for (const type of ['business-card', 'mini-site', 'website'] as const) {
      const sanitized = sanitizeProjectConfigByType(
        {
          businessName: 'Acme',
          googleMapsLink: '',
          mapEmbedUrl: '',
          social: { facebook: '', instagram: 'instagram.com/acme', youtube: undefined },
        },
        type,
      );

      expect(sanitized.googleMapsLink).toBe('');
      expect(sanitized.mapEmbedUrl).toBe('');
      expect(sanitized.social).toEqual({
        facebook: '',
        instagram: 'instagram.com/acme',
        youtube: undefined,
      });
    }
  });

  it('leaves configs without link fields completely alone', () => {
    const sanitized = sanitizeProjectConfigByType({ businessName: 'Acme' }, 'website');
    expect('googleMapsLink' in sanitized).toBe(false);
    expect('mapEmbedUrl' in sanitized).toBe(false);
    expect('social' in sanitized).toBe(false);
  });

  it('preserves legitimate links on every product type', () => {
    for (const type of ['business-card', 'mini-site', 'website'] as const) {
      const sanitized = sanitizeProjectConfigByType(
        {
          businessName: 'Acme',
          googleMapsLink: 'https://maps.google.com/?q=acme',
          mapEmbedUrl: 'https://www.google.com/maps/embed?pb=x',
        },
        type,
      );
      expect(sanitized.googleMapsLink).toBe('https://maps.google.com/?q=acme');
      expect(sanitized.mapEmbedUrl).toBe('https://www.google.com/maps/embed?pb=x');
    }
  });

  it('keeps product identity and collection semantics intact', () => {
    // The sanitiser touches this config object, so the surrounding contracts are
    // asserted here rather than assumed.
    const sanitized = sanitizeProjectConfigByType(
      {
        businessName: 'Acme',
        projectType: 'mini-site',
        templateMeta: { selectedTemplateId: 'mini-site/luxury' },
        galleryImages: [],
        services: [{ title: 'Cut' }],
        googleMapsLink: 'https://maps.google.com/?q=acme',
      },
      'mini-site',
    );

    expect(sanitized.projectType).toBe('mini-site');
    expect(sanitized.templateMeta).toEqual({ selectedTemplateId: 'mini-site/luxury' });
    // An explicitly cleared gallery must not become "unconfigured".
    expect(sanitized.galleryImages).toEqual([]);
    expect(sanitized.services).toEqual([{ title: 'Cut' }]);

    const unconfigured = sanitizeProjectConfigByType({ businessName: 'Acme' }, 'mini-site');
    expect('galleryImages' in unconfigured).toBe(false);
  });
});

describe('isAdminIdentity', () => {
  it('matches a verified admin email exactly, ignoring case and padding', () => {
    env.ADMIN_EMAIL = 'owner@example.com';
    env.ADMIN_PHONE = undefined;
    expect(
      isAdminIdentity({ uid: 'u1', email: ' Owner@Example.com ', emailVerified: true, phone: null, name: null }),
    ).toBe(true);
    expect(
      isAdminIdentity({ uid: 'u2', email: 'someone@example.com', emailVerified: true, phone: null, name: null }),
    ).toBe(false);
  });

  it('refuses an unverified address even when it equals ADMIN_EMAIL', () => {
    // A federated provider can assert an email it never verified.
    env.ADMIN_EMAIL = 'owner@example.com';
    env.ADMIN_PHONE = undefined;
    expect(
      isAdminIdentity({ uid: 'u1', email: 'owner@example.com', emailVerified: false, phone: null, name: null }),
    ).toBe(false);
    expect(
      isAdminIdentity({ uid: 'u2', email: 'owner@example.com', phone: null, name: null }),
    ).toBe(false);
  });

  it('requires an exact phone match rather than a suffix match', () => {
    env.ADMIN_EMAIL = undefined;
    env.ADMIN_PHONE = '+91 98765 43210';

    expect(isAdminIdentity({ uid: 'u1', email: null, phone: '+919876543210', name: null })).toBe(true);
    // Regression: a suffix comparison let a different country code impersonate the admin.
    expect(isAdminIdentity({ uid: 'u2', email: null, phone: '+19876543210', name: null })).toBe(false);
    expect(isAdminIdentity({ uid: 'u3', email: null, phone: '+9198765432100', name: null })).toBe(false);
    expect(isAdminIdentity({ uid: 'u4', email: null, phone: '43210', name: null })).toBe(false);
  });

  it('denies everyone when no admin is configured', () => {
    env.ADMIN_EMAIL = undefined;
    env.ADMIN_PHONE = undefined;
    expect(
      isAdminIdentity({ uid: 'u1', email: 'owner@example.com', emailVerified: true, phone: null, name: null }),
    ).toBe(false);
    expect(isAdminIdentity(undefined)).toBe(false);
  });
});

describe('webhook secret verification fails closed', () => {
  it('rejects Telegram updates when no webhook secret is configured', () => {
    env.TELEGRAM_WEBHOOK_SECRET = undefined;
    // Regression: this previously returned true whenever NODE_ENV was not 'production',
    // so a host that forgot NODE_ENV accepted unsigned updates.
    expect(verifyTelegramWebhookSecret(undefined)).toBe(false);
    expect(verifyTelegramWebhookSecret('anything')).toBe(false);
  });

  it('accepts only the configured Telegram secret', () => {
    env.TELEGRAM_WEBHOOK_SECRET = 'telegram-secret';
    expect(verifyTelegramWebhookSecret('telegram-secret')).toBe(true);
    expect(verifyTelegramWebhookSecret('telegram-secre')).toBe(false);
    expect(verifyTelegramWebhookSecret(undefined)).toBe(false);
  });

  it('rejects WhatsApp payloads when no app secret is configured', () => {
    env.WHATSAPP_APP_SECRET = undefined;
    expect(verifyWhatsappSignature(Buffer.from('{}'), 'sha256=deadbeef')).toBe(false);
    expect(verifyWhatsappSignature(Buffer.from('{}'), undefined)).toBe(false);
  });

  it('accepts a correctly signed WhatsApp body and rejects a tampered one', () => {
    env.WHATSAPP_APP_SECRET = 'whatsapp-app-secret';
    const body = Buffer.from(JSON.stringify({ entry: [{ id: '1' }] }), 'utf8');
    const digest = crypto
      .createHmac('sha256', 'whatsapp-app-secret')
      .update(body)
      .digest('hex');

    expect(verifyWhatsappSignature(body, `sha256=${digest}`)).toBe(true);
    // Signature must be checked against the exact raw bytes.
    expect(verifyWhatsappSignature(Buffer.from('{"entry":[]}'), `sha256=${digest}`)).toBe(false);
    expect(verifyWhatsappSignature(body, digest)).toBe(false);
  });
});

describe('clientIpKey', () => {
  it('uses the plain address for IPv4, including IPv4-mapped form', () => {
    expect(clientIpKey(reqWithIp('203.0.113.9'))).toBe('203.0.113.9');
    expect(clientIpKey(reqWithIp('::ffff:203.0.113.9'))).toBe('203.0.113.9');
  });

  it('collapses an IPv6 address to its /64 so a client cannot rotate out of its bucket', () => {
    const a = clientIpKey(reqWithIp('2001:db8:1234:5678:aaaa:bbbb:cccc:dddd'));
    const b = clientIpKey(reqWithIp('2001:db8:1234:5678:1111:2222:3333:4444'));
    expect(a).toBe(b);

    const other = clientIpKey(reqWithIp('2001:db8:1234:9999:aaaa:bbbb:cccc:dddd'));
    expect(other).not.toBe(a);
  });

  it('handles compressed IPv6 notation', () => {
    expect(clientIpKey(reqWithIp('2001:db8::1'))).toBe('2001:db8:0:0::/64');
  });

  it('falls back to a constant key when the address is unavailable', () => {
    expect(clientIpKey({} as Request)).toBe('unknown');
  });
});
