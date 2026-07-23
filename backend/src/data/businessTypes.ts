/** Canonical project types for chat flow. */
export const CHAT_PROJECT_TYPES = [
  { id: 'business-card', label: 'Business Card' },
  { id: 'mini-site', label: 'Mini Website' },
  { id: 'website', label: 'Full Website' },
] as const;

export type ChatProjectTypeId = (typeof CHAT_PROJECT_TYPES)[number]['id'];

export const LEGACY_BUSINESS_TYPES = [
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
export type LegacyBusinessTypeId = (typeof LEGACY_BUSINESS_TYPES)[number]['id'];
export type WhatsappBusinessTypeId = ChatProjectTypeId | LegacyBusinessTypeId;

export function resolveBusinessType(input: string): WhatsappBusinessTypeId | null {
  const legacy = resolveLegacyBusinessType(input);
  if (legacy) return legacy as unknown as WhatsappBusinessTypeId;
  return resolveProjectType(input);
}

export function resolveLegacyBusinessType(input: string): string | null {
  const trimmed = input.trim().toLowerCase();
  const asNumber = Number.parseInt(trimmed, 10);
  if (!Number.isNaN(asNumber) && asNumber >= 1 && asNumber <= LEGACY_BUSINESS_TYPES.length) {
    return LEGACY_BUSINESS_TYPES[asNumber - 1].id;
  }
  const byId = LEGACY_BUSINESS_TYPES.find((t) => t.id === trimmed);
  if (byId) return byId.id;
  const byLabel = LEGACY_BUSINESS_TYPES.find((t) =>
    t.label.toLowerCase().includes(trimmed),
  );
  return byLabel?.id ?? null;
}

export function resolveProjectType(input: string): ChatProjectTypeId | null {
  const trimmed = input.trim().toLowerCase();
  const asNumber = Number.parseInt(trimmed, 10);
  if (!Number.isNaN(asNumber) && asNumber >= 1 && asNumber <= CHAT_PROJECT_TYPES.length) {
    return CHAT_PROJECT_TYPES[asNumber - 1].id;
  }
  const byId = CHAT_PROJECT_TYPES.find((t) => t.id === trimmed);
  if (byId) return byId.id;
  const byLabel = CHAT_PROJECT_TYPES.find((t) => t.label.toLowerCase().includes(trimmed));
  return byLabel?.id ?? null;
}

export function businessTypePrompt(): string {
  const lines = LEGACY_BUSINESS_TYPES.map((t, i) => `${i + 1}. ${t.label}`);
  return `Choose your business type (reply with a number):\n${lines.join('\n')}`;
}

export function projectTypePrompt(): string {
  const lines = CHAT_PROJECT_TYPES.map(
    (t, i) => `${i + 1}. ${t.label}`,
  );
  return `What would you like to create? (reply with a number):\n${lines.join('\n')}`;
}
