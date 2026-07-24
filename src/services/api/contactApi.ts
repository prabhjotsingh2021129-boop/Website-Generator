import { apiClient } from './client';

export async function submitContactMessage(payload: {
  name: string;
  email: string;
  phone: string;
  businessType: string;
  subject: string;
  message: string;
}) {
  const { data } = await apiClient.post('/public/contact', payload);
  return data as { ok: boolean };
}
