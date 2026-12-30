import type { FaqItem } from './types';

export const faqsData: FaqItem[] = [
  {
    id: 'faq-pago',
    order: 1,
    visible: true,
    question: '¿Cómo se paga un proyecto?',
    answer:
      'Trabajamos con total transparencia: pagas 50% al iniciar el desarrollo y 50% cuando ves tu web o sistema listo para publicar. Para sistemas a medida más grandes también podemos acordar pagos por hitos.',
  },
  {
    id: 'faq-borrador',
    order: 2,
    visible: true,
    question: '¿De verdad puedo pedir un borrador visual gratis en 24 horas?',
    answer:
      'Sí. Antes de que pagues nada te mostramos una propuesta visual básica de cómo se vería tu página en escritorio y celular. Si te convence el enfoque, avanzamos con el desarrollo completo.',
  },
  {
    id: 'faq-propiedad',
    order: 3,
    visible: true,
    question: '¿El dominio y el código quedan a mi nombre?',
    answer:
      'Sí, siempre. No te atamos con mensualidades escondidas ni secuestramos tu proyecto: el dominio, las cuentas principales y el código entregado quedan bajo tu propiedad.',
  },
  {
    id: 'faq-editar',
    order: 4,
    visible: true,
    question: '¿Voy a poder cambiar precios, textos y fotos yo mismo?',
    answer:
      'En los planes con panel, Tienda Online y Sistemas a Medida incluimos un panel sencillo para que actualices precios, fotos, horarios o contenido desde el celular o el computador sin llamarnos.',
  },
  {
    id: 'faq-tiempos',
    order: 5,
    visible: true,
    question: '¿Cuánto demora la entrega?',
    answer:
      'Una Landing o Web Rápida suele estar lista en 24 a 48 horas; una Web Pyme con Panel entre 2 y 4 días; y una Tienda Online o sistema de reservas entre 4 y 7 días. Los sistemas a medida se planifican según el alcance.',
  },
  {
    id: 'faq-ubicacion',
    order: 6,
    visible: true,
    question: '¿Solo trabajas en Santiago de Chile?',
    answer:
      'Estoy ubicado físicamente en Santiago de Chile, pero trabajo de forma 100% remota con negocios de todo Chile y Latinoamérica (por ejemplo, proyectos en Ecuador). Toda la coordinación y entrega se hace online.',
  },
];
