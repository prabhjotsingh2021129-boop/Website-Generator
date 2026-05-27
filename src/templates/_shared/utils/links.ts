export function whatsappLink(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  if (message) return `${base}?text=${encodeURIComponent(message)}`;
  return base;
}

export function telLink(phone: string): string {
  return `tel:${phone.replace(/\s/g, '')}`;
}

export function fullAddress(config: {
  address: string;
  city: string;
  state?: string;
  pincode?: string;
}): string {
  return [config.address, config.city, config.state, config.pincode].filter(Boolean).join(', ');
}
