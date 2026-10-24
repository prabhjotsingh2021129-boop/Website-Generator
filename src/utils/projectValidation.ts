import { getSiteFormSchema } from '@/schemas/siteFormSchema';
import type { SiteConfig } from '@/types/siteConfig';

export function getProjectValidationError(config: SiteConfig): string | null {
  const result = getSiteFormSchema(config.projectType).safeParse(config);
  if (result.success) return null;
  return [
    ...new Set(
      result.error.issues.map((issue) => {
        const field = issue.path.join('.');
        return field ? `${field}: ${issue.message}` : issue.message;
      }),
    ),
  ].join('; ');
}
