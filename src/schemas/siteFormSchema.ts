import { getSiteFormSchema as getSchema } from './siteFormSchemas';

export const siteFormSchema = getSchema('website');
export const getSiteFormSchema = getSchema;
export type { SiteFormValues } from './siteFormSchemas';
