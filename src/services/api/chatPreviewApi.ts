import type { SiteConfig } from '@/types/siteConfig';
import { apiClient } from './client';

export type ChatPreviewResponse = {
  businessType: string;
  businessName?: string;
  configData: SiteConfig;
};

export async function fetchChatPreview(token: string): Promise<ChatPreviewResponse> {
  const { data } = await apiClient.get<ChatPreviewResponse>(`/chat/preview/${token}`);
  return data;
}
