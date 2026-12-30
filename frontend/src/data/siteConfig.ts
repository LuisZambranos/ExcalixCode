import type { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  brandName: 'EXCALIX',
  brandHighlight: 'CODE',
  whatsappNumber: '56958913461',
  whatsappDisplay: '+56 9 5891 3461',
  defaultWhatsappMessage:
    'Hola Luis, vengo de tu web Excalix Code y me gustaría pedir un borrador visual gratis para mi proyecto.',
  location: 'Santiago, Chile',
  coverage: 'Chile y Latinoamérica',
  heroHook: 'Borrador visual gratis en menos de 24 horas',
  paymentTerms: 'Pagas 50% al inicio y 50% al verla lista',
  responseTime: 'Respuesta en menos de 24 horas',
  socials: {
    github: 'https://github.com/LuisZambranos',
    linkedin: 'https://www.linkedin.com/in/luis-zambranos',
    // Dejar vacío mientras se crea el perfil para evitar enlaces rotos
    instagram: '',
  },
};

export function buildWhatsAppUrlFor(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppUrl(customMessage?: string): string {
  return buildWhatsAppUrlFor(
    siteConfig.whatsappNumber,
    customMessage ?? siteConfig.defaultWhatsappMessage
  );
}
