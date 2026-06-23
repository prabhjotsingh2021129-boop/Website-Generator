import { describe, expect, it } from 'vitest';
import { resolveBusinessType } from '../src/data/businessTypes.js';
import { buildConfigFromAnswers } from '../src/data/sampleConfigs.js';

describe('whatsapp conversation helpers', () => {
  it('resolves business type by number and id', () => {
    expect(resolveBusinessType('1')).toBe('salon');
    expect(resolveBusinessType('chemist')).toBe('chemist');
  });

  it('builds site config from collected answers', () => {
    const config = buildConfigFromAnswers({
      businessType: 'chemist',
      businessName: 'Test Pharmacy',
      ownerName: 'Amit',
      phone: '+91 99999 88888',
      city: 'Delhi',
      address: '12 MG Road',
    });
    expect(config?.businessName).toBe('Test Pharmacy');
    expect(config?.businessType).toBe('chemist');
    expect(config?.city).toBe('Delhi');
  });
});
