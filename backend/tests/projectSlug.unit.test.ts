import { describe, expect, it } from 'vitest';
import {
  normalizeSlugInput,
  toSlug,
  validateSlugFormat,
} from '../src/services/projectService.js';

describe('project slug validation', () => {
  it('normalizes business names to URL-safe slugs', () => {
    expect(normalizeSlugInput('Sharma Chemist')).toBe('sharma-chemist');
    expect(toSlug('  My Shop!!!  ')).toBe('my-shop');
  });

  it('rejects slugs shorter than 2 characters after normalization', () => {
    const result = validateSlugFormat('a');
    expect(result.valid).toBe(false);
    expect(result.reason).toBe('invalid');
  });

  it('rejects input that normalizes to an invalid slug', () => {
    const result = validateSlugFormat('!@#');
    expect(result.valid).toBe(false);
    expect(result.reason).toBe('invalid');
  });

  it('rejects reserved route slugs', () => {
    const result = validateSlugFormat('admin');
    expect(result.valid).toBe(false);
    expect(result.reason).toBe('reserved');
  });

  it('accepts valid custom slugs', () => {
    const result = validateSlugFormat('sharma-chemist-2024');
    expect(result.valid).toBe(true);
    expect(result.slug).toBe('sharma-chemist-2024');
  });

  it('truncates slugs to 64 characters', () => {
    const longInput = 'a'.repeat(80);
    expect(normalizeSlugInput(longInput).length).toBe(64);
  });
});
