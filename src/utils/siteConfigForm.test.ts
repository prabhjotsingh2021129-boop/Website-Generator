import { describe, expect, it } from 'vitest';
import { getSampleConfig } from '@/data/sampleData';
import { getSiteFormSchema } from '@/schemas/siteFormSchema';
import { sanitizeProjectConfigByType } from '@/services/projectConfigSanitizer';
import { configToForm, formToConfig } from './siteConfigForm';
import { getProjectValidationError } from './projectValidation';

describe('project form round trips', () => {
  it.each(['business-card', 'mini-site', 'website'] as const)(
    'preserves %s and its selected template through validated submission',
    (projectType) => {
      const config = {
        ...getSampleConfig('salon'),
        projectType,
        templateMeta: { selectedTemplateId: 'selected-template' },
      };
      const validated = getSiteFormSchema(projectType).parse(configToForm(config));
      const result = formToConfig(validated, 'salon', config);
      expect(result.projectType).toBe(projectType);
      expect(result.templateMeta?.selectedTemplateId).toBe('selected-template');
    },
  );

  it.each(['business-card', 'mini-site'] as const)(
    'accepts a saved %s without hidden website-only fields',
    (projectType) => {
      const saved = sanitizeProjectConfigByType({ ...getSampleConfig('salon'), projectType });
      Reflect.deleteProperty(saved, 'timings');
      if (projectType === 'business-card') Reflect.deleteProperty(saved, 'services');
      expect(getProjectValidationError(saved)).toBeNull();
      const form = configToForm(saved);
      expect(form.timings).toEqual([]);
      if (projectType === 'business-card') expect(form.services).toEqual([]);
    },
  );

  it('keeps opening hours and services required for full websites', () => {
    const config = { ...getSampleConfig('salon'), timings: [], services: [] };
    expect(getProjectValidationError(config)).toContain('timings');
    expect(getProjectValidationError(config)).toContain('services');
  });

  it('reports actionable field errors', () => {
    expect(getProjectValidationError({ ...getSampleConfig('salon'), phone: '' })).toContain(
      'phone: Valid phone required',
    );
  });

  it('does not restore a deliberately empty gallery', () => {
    const config = {
      ...getSampleConfig('salon'),
      galleryImages: ['https://example.com/photo.png'],
    };
    const result = formToConfig({ ...configToForm(config), galleryImages: [] }, 'salon', config);
    expect(result.galleryImages).toEqual([]);
  });

  it('retains template gallery defaults when no gallery has been configured', () => {
    const config = getSampleConfig('salon');
    expect(formToConfig(configToForm(config), 'salon', config).galleryImages).toBeUndefined();
  });

  it('retains existing product identity if legacy form data omits it', () => {
    const config = { ...getSampleConfig('salon'), projectType: 'mini-site' as const };
    const values = configToForm(config);
    Reflect.deleteProperty(values, 'projectType');
    expect(formToConfig(values, 'salon', config).projectType).toBe('mini-site');
  });
});
