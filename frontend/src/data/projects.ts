import type { ProjectItem } from './types';

export const projectsData: ProjectItem[] = [
  {
    id: 'aj-studio-panel',
    order: 1,
    visible: true,
    featuredInHero: true,
    title: 'AJ Studio Panel',
    category: 'Sistema de Gestión y Reservas',
    categoryType: 'sistema',
    challenge:
      'Reducir los tiempos muertos por mala gestión de reservas y optimizar el flujo interno de la barbería.',
    solution:
      'Desarrollo de un sistema organizativo con agenda inteligente, reservas automatizadas, pasarela de pagos y panel administrativo completo.',
    impact: [
      'Reducción del 100% en tiempo administrativo manual.',
      'Incremento en la percepción profesional de la barbería.',
      'Control total sobre los ingresos y la agenda del personal.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Firebase', 'Vite'],
    gradient: 'from-excalix-purple to-excalix-orange',
    link: 'https://ajstudio.cl/',
    displayUrl: 'ajstudio.cl',
    desktopImage: '/homeAJStudio.png',
    mobileImage: undefined,
  },
  {
    id: 'finax',
    order: 2,
    visible: true,
    featuredInHero: true,
    title: 'Finax',
    category: 'Dashboard Financiero',
    categoryType: 'app',
    challenge:
      'Desorden en las finanzas personales y falta de control claro sobre ingresos y gastos.',
    solution:
      'Aplicación web de alto rendimiento orientada a la gestión clara de las finanzas mediante una experiencia de usuario simple y directa.',
    impact: [
      'Carga y visualización de datos financieros en tiempo real.',
      'Interfaz intuitiva que mejora la retención y experiencia del usuario.',
      'Arquitectura escalable preparada para futuros módulos.',
    ],
    tech: ['React', 'Vite', 'TypeScript', 'CSS'],
    gradient: 'from-excalix-orange to-excalix-fuchsia',
    link: 'https://finax-cl.vercel.app/',
    displayUrl: 'finax-cl.vercel.app',
    desktopImage: '/FinaxDashboard.jpeg',
    mobileImage: undefined,
  },
  {
    id: 'fletes-jez',
    order: 3,
    visible: true,
    featuredInHero: true,
    title: 'Fletes Jez',
    category: 'Logística y Operaciones',
    categoryType: 'sistema',
    challenge:
      'Reducir el tiempo de respuesta en las cotizaciones y aumentar la productividad operativa de la empresa.',
    solution:
      'Sistema a medida para cotizar automáticamente y panel de gestión de reservas para optimizar procesos.',
    impact: [
      'Mejora significativa en los tiempos de respuesta al cliente.',
      'Mejores resultados en la captación de clientes.',
      'Centralización total de la información operativa.',
    ],
    tech: ['React', 'Vite', 'TypeScript', 'JavaScript', 'CSS', 'Firebase'],
    gradient: 'from-excalix-fuchsia to-excalix-purple',
    link: 'https://fletesjez.vercel.app/',
    displayUrl: 'fletesjez.vercel.app',
    desktopImage: '/FletesJez.jpg',
    mobileImage: undefined,
  },
  {
    id: 'escuela-ula',
    order: 4,
    visible: true,
    featuredInHero: true,
    title: 'Escuela Unión Latinoamericana',
    category: 'Gestión y Marketing Educacional',
    categoryType: 'corporativo',
    challenge:
      'Digitalizar la gestión administrativa y potenciar la captación de alumnos mediante una plataforma moderna.',
    solution:
      'Desarrollo de un sitio web robusto con sistema de postulaciones, catálogo de cursos y publicación de noticias escolares.',
    impact: [
      'Difusión ágil y ordenada de las noticias del colegio.',
      'Incremento del 40% en la visibilidad orgánica en buscadores.',
      'Plataforma centralizada para la comunicación con familias.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind', 'Sanity', 'Vite'],
    gradient: 'from-red-600 to-pink-600',
    link: 'https://escuelaula.cl/',
    displayUrl: 'escuelaula.cl',
    desktopImage: '/escuelaula.png',
    mobileImage: undefined,
  },
  {
    id: 'forja',
    order: 5,
    visible: true,
    featuredInHero: true,
    title: 'Forja',
    category: 'Aplicación de Gestión de Ejercicios',
    categoryType: 'app',
    challenge:
      'Crear una aplicación que permita diseñar rutinas de entrenamiento, llevar seguimiento de progresos y compartir rutinas con otros usuarios.',
    solution:
      'Desarrollo de una aplicación web con gestión de ejercicios, armado de rutinas y seguimiento histórico de rendimiento.',
    impact: [
      'Mejora significativa en la organización de cada entrenamiento.',
      'Mejores resultados en el progreso de los usuarios.',
      'Historial y estadísticas detalladas para medir la evolución.',
    ],
    tech: ['React', 'Vite', 'TypeScript', 'CSS', 'Firebase'],
    gradient: 'from-amber-500 to-orange-600',
    link: 'https://forja-cl.vercel.app/',
    displayUrl: 'forja-cl.vercel.app',
    desktopImage: '/Forja.png',
    mobileImage: undefined,
  },
];
