export type ProjectType = 'business-card' | 'mini-site' | 'website';

export type ProjectStatus = 'draft' | 'ready';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface ProjectRecord {
  _id: string;
  projectName: string;
  type: ProjectType;
  template: string;
  slug?: string;
  status: ProjectStatus;
  published?: boolean;
  liveUrl?: string | null;
  paymentStatus?: PaymentStatus;
  data: Record<string, unknown>;
  configData: Record<string, unknown>;
  businessName: string;
  businessType: string;
  updatedAt: string;
}
