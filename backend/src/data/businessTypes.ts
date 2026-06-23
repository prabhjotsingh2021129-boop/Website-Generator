/** Mirrors frontend business types for WhatsApp conversation flow. */
export const WHATSAPP_BUSINESS_TYPES = [
  { id: 'salon', label: 'Salon' },
  { id: 'doctor', label: 'Doctor clinic' },
  { id: 'dentist', label: 'Dentist' },
  { id: 'chemist', label: 'Chemist / Medical store' },
  { id: 'laboratory', label: 'Laboratory' },
  { id: 'departmental_store', label: 'Departmental store' },
  { id: 'shoes_store', label: 'Shoes store' },
  { id: 'beauty_salon', label: 'Beauty salon' },
  { id: 'appliances_store', label: 'Appliances store' },
] as const;

export type WhatsappBusinessTypeId = (typeof WHATSAPP_BUSINESS_TYPES)[number]['id'];

export function resolveBusinessType(input: string): WhatsappBusinessTypeId | null {
  const trimmed = input.trim().toLowerCase();
  const asNumber = Number.parseInt(trimmed, 10);
  if (!Number.isNaN(asNumber) && asNumber >= 1 && asNumber <= WHATSAPP_BUSINESS_TYPES.length) {
    return WHATSAPP_BUSINESS_TYPES[asNumber - 1].id;
  }
  const byId = WHATSAPP_BUSINESS_TYPES.find((t) => t.id === trimmed);
  if (byId) return byId.id;
  const byLabel = WHATSAPP_BUSINESS_TYPES.find((t) =>
    t.label.toLowerCase().includes(trimmed),
  );
  return byLabel?.id ?? null;
}

export function businessTypePrompt(): string {
  const lines = WHATSAPP_BUSINESS_TYPES.map(
    (t, i) => `${i + 1}. ${t.label}`,
  );
  return `Choose your business type (reply with a number):\n${lines.join('\n')}`;
}
