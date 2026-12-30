import type { PricingPlan } from './types';

export const pricingPlans: PricingPlan[] = [
  {
    id: 'landing-web-rapida',
    order: 1,
    visible: true,
    name: 'Landing / Web Rápida',
    tagline: 'Ideal para emprendedores que venden por Instagram o WhatsApp',
    deliveryTime: '24 a 48 h',
    priceLabel: 'Desde',
    priceFrom: '$59.990',
    priceNote: 'CLP · pago único',
    features: [
      'Diseño limpio y optimizado para celular',
      'Botón directo a tu WhatsApp con mensaje listo',
      'Ubicación, horarios, servicios y redes sociales',
      'Borrador visual gratis en menos de 24 horas',
    ],
    whatsappMessage:
      'Hola Luis, me interesa el plan Landing / Web Rápida (desde $59.990) y me gustaría pedir un borrador visual gratis.',
  },
  {
    id: 'web-pyme-panel',
    order: 2,
    visible: true,
    name: 'Web Pyme con Panel',
    tagline: 'Para negocios que necesitan verse serios y editar sin depender',
    deliveryTime: '2 a 4 días',
    priceLabel: 'Desde',
    priceFrom: '$119.990',
    priceNote: 'CLP · pago único',
    highlighted: true,
    badge: 'Más pedida',
    features: [
      'Panel propio para editar textos, fotos y precios',
      'Optimización SEO para aparecer en Google',
      'WhatsApp directo, mapa interactivo y formulario',
      'Dominio y código quedan a tu nombre',
    ],
    whatsappMessage:
      'Hola Luis, me interesa el plan Web Pyme con Panel (desde $119.990) y me gustaría pedir un borrador visual gratis.',
  },
  {
    id: 'tienda-reservas',
    order: 3,
    visible: true,
    name: 'Tienda Online / Reservas',
    tagline: 'Para vender productos o agendar horas con cobro en línea',
    deliveryTime: '4 a 7 días',
    priceLabel: 'Desde',
    priceFrom: '$179.990',
    priceNote: 'CLP · pago único',
    features: [
      'Catálogo autoadministrable o sistema de reservas',
      'Integración con Webpay o Mercado Pago',
      'Aviso de cada pedido o reserva al WhatsApp',
      'Panel de gestión sencillo para tu equipo',
    ],
    whatsappMessage:
      'Hola Luis, me interesa el plan Tienda Online / Reservas (desde $179.990) y me gustaría conversar sobre mi negocio.',
  },
  {
    id: 'sistema-a-medida',
    order: 4,
    visible: true,
    name: 'Sistema a Medida',
    tagline: 'Software operativo para gimnasios, barberías, logística y pymes',
    deliveryTime: 'Según alcance',
    priceLabel: 'Desde',
    priceFrom: '$250.000',
    priceNote: 'CLP · cotización por alcance',
    features: [
      'Dashboards, control de usuarios y roles',
      'Automatizaciones, cotizadores y flujos internos',
      'Panel administrativo completo hecho a medida',
      'Arquitectura escalable lista para crecer',
    ],
    whatsappMessage:
      'Hola Luis, me interesa cotizar un Sistema a Medida (desde $250.000) para automatizar procesos en mi negocio.',
  },
];
