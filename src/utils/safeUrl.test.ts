import { describe, expect, it } from 'vitest';
import {
  isDangerousUrl,
  safeEmbedUrl,
  safeLinkUrl,
  sanitizeStoredSocial,
  sanitizeStoredUrl,
} from './safeUrl';
import { getSiteFormSchema } from '@/schemas/siteFormSchemas';

describe('isDangerousUrl', () => {
  it('flags script-bearing schemes', () => {
    // `new URL()` — and therefore zod's .url() — parses all of these without complaint.
    expect(isDangerousUrl('javascript:alert(1)')).toBe(true);
    expect(isDangerousUrl('JAVASCRIPT:alert(1)')).toBe(true);
    expect(isDangerousUrl('  javascript:alert(1)  ')).toBe(true);
    expect(isDangerousUrl('data:text/html,<script>alert(1)</script>')).toBe(true);
    expect(isDangerousUrl('vbscript:msgbox(1)')).toBe(true);
  });

  it('does not flag ordinary, relative or empty values', () => {
    expect(isDangerousUrl('https://example.com/page?a=1')).toBe(false);
    expect(isDangerousUrl('http://example.com')).toBe(false);
    expect(isDangerousUrl('instagram.com/acme')).toBe(false);
    expect(isDangerousUrl('/relative/path')).toBe(false);
    expect(isDangerousUrl('')).toBe(false);
    expect(isDangerousUrl(undefined)).toBe(false);
  });
});

describe('stored value sanitising', () => {
  it('neutralises a dangerous value without changing its type', () => {
    expect(sanitizeStoredUrl('javascript:alert(1)')).toBe('');
  });

  it('leaves everything else exactly as stored', () => {
    // Regression: an allowlist approach turned '' and scheme-less links into
    // undefined, silently deleting customer data on every save.
    expect(sanitizeStoredUrl('')).toBe('');
    expect(sanitizeStoredUrl(null)).toBe(null);
    expect(sanitizeStoredUrl(undefined)).toBe(undefined);
    expect(sanitizeStoredUrl('instagram.com/acme')).toBe('instagram.com/acme');
  });

  it('preserves social object shape', () => {
    expect(
      sanitizeStoredSocial({ facebook: 'javascript:alert(1)', instagram: '', youtube: null }),
    ).toEqual({ facebook: '', instagram: '', youtube: null });
    expect(sanitizeStoredSocial(undefined)).toBe(undefined);
  });
});

describe('render guards', () => {
  it('drops dangerous and empty hrefs, keeps the rest', () => {
    expect(safeLinkUrl('javascript:alert(1)')).toBeUndefined();
    expect(safeLinkUrl('')).toBeUndefined();
    expect(safeLinkUrl(undefined)).toBeUndefined();
    expect(safeLinkUrl('  https://example.com  ')).toBe('https://example.com');
    expect(safeLinkUrl('instagram.com/acme')).toBe('instagram.com/acme');
  });

  it('requires an absolute https iframe src', () => {
    expect(safeEmbedUrl('https://www.google.com/maps/embed?pb=x')).toBe(
      'https://www.google.com/maps/embed?pb=x',
    );
    expect(safeEmbedUrl('http://www.google.com/maps/embed?pb=x')).toBeUndefined();
    expect(safeEmbedUrl('javascript:alert(1)')).toBeUndefined();
    // A relative src would frame this site inside itself.
    expect(safeEmbedUrl('maps/embed')).toBeUndefined();
  });
});

describe('site form schema link handling', () => {
  const baseValues = {
    businessType: 'salon',
    businessName: 'Acme Salon',
    ownerName: 'Priya Sharma',
    phone: '9876543210',
    address: '12 Main Road',
    city: 'Chandigarh',
    about: 'We have served the neighbourhood for ten years.',
    social: {},
    showPrabhjotCredit: true,
    timings: [{ day: 'Mon', open: '09:00', close: '18:00' }],
    services: [{ title: 'Haircut' }],
  };

  for (const projectType of ['business-card', 'mini-site', 'website'] as const) {
    it(`rejects a javascript: map embed on ${projectType}`, () => {
      const result = getSiteFormSchema(projectType).safeParse({
        ...baseValues,
        projectType,
        mapEmbedUrl: 'javascript:alert(1)',
      });
      expect(result.success).toBe(false);
    });

    it(`rejects a javascript: social link on ${projectType}`, () => {
      const result = getSiteFormSchema(projectType).safeParse({
        ...baseValues,
        projectType,
        social: { facebook: 'javascript:alert(1)' },
      });
      expect(result.success).toBe(false);
    });

    it(`adds https:// to a bare host instead of blocking the save on ${projectType}`, () => {
      // An existing project can hold a scheme-less link; failing it would make the
      // project uneditable rather than merely flagging the field.
      const result = getSiteFormSchema(projectType).safeParse({
        ...baseValues,
        projectType,
        googleMapsLink: 'maps.google.com/?q=acme',
        social: { instagram: 'instagram.com/acme' },
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.googleMapsLink).toBe('https://maps.google.com/?q=acme');
        expect(result.data.social.instagram).toBe('https://instagram.com/acme');
      }
    });

    it(`keeps empty link fields empty on ${projectType}`, () => {
      const result = getSiteFormSchema(projectType).safeParse({
        ...baseValues,
        projectType,
        googleMapsLink: '',
        mapEmbedUrl: '',
        social: { facebook: '', instagram: '', youtube: '' },
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.googleMapsLink).toBe('');
        expect(result.data.social.facebook).toBe('');
      }
    });

    it(`still accepts fully-qualified links on ${projectType}`, () => {
      const result = getSiteFormSchema(projectType).safeParse({
        ...baseValues,
        projectType,
        mapEmbedUrl: 'https://www.google.com/maps/embed?pb=x',
        googleMapsLink: 'https://maps.google.com/?q=acme',
        social: { facebook: 'https://facebook.com/acme', instagram: '' },
      });
      expect(result.success).toBe(true);
    });
  }
});
