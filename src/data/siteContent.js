/**
 * ============================================================================
 * CONFIGURACIÓN CENTRALIZADA DE CONTENIDOS — MM | Diseño Web (@mm.webs)
 * ============================================================================
 * Maika: desde este único archivo podés editar textos, datos de contacto,
 * enlaces de WhatsApp/Instagram, servicios, pasos de tu proceso, proyectos
 * del portafolio y preguntas frecuentes sin tocar el código de los componentes.
 * ============================================================================
 */

export const SITE_CONFIG = {
  brandName: 'MM | Diseño Web',
  shortBrand: 'MM',
  founderName: 'Maika Martínez',
  instagramHandle: '@mm.webs',
  instagramUrl: 'https://www.instagram.com/mm.webs',

  // Número oficial de WhatsApp de Maika Martínez (formato internacional sin + ni espacios)
  whatsappNumber: '5491166298245',
  whatsappDisplay: '+54 9 11 6629-8245',
  whatsappDefaultMessage:
    'Hola Maika, me interesa empezar un proyecto y coordinar el diseño para mi marca.',

  // Correo oficial de Maika Martínez
  email: 'maika.dani4884@gmail.com',
  location: 'Buenos Aires, Argentina · Proyectos para todo el mundo',

  // Foto de perfil en "Sobre Mí":
  // Reemplazá el archivo en /public/assets/maika.jpg por tu foto real
  founderImage: './assets/maika.jpg',
};

/**
 * Helper para generar el enlace directo a WhatsApp con mensaje personalizado
 */
export function getWhatsAppLink(customMessage) {
  const message = encodeURIComponent(
    customMessage || SITE_CONFIG.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Mi Trabajo', href: '#trabajo' },
  { label: 'Consultas', href: '#consultas' },
];

export const HERO_CONTENT = {
  badge: 'MM | Diseño Web & Estrategia Digital',
  headlineTop: 'ELEVO',
  headlineBottom: 'TU MARCA',
  subtitleParts: {
    before: 'Diseño web ',
    emphasis1: 'estratégico',
    middle: ' y una identidad visual ',
    emphasis2: 'magnética',
    after: ' para marcas que quieren verse profesionales.',
  },
  primaryCta: 'Coordinar Diseño',
  secondaryCta: 'Ver mis servicios',
  metrics: [
    { value: '100%', label: 'Diseño a medida' },
    { value: 'Mobile', label: 'Adaptable a celulares' },
    { value: 'UX/UI', label: 'Enfoque en conversión' },
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: 'Sobre mí',
  titleStart: 'Detrás de cada web hay una marca con ',
  titleItalic: 'propósito',
  paragraphs: [
    '¡Hola! Soy Maika Martínez y me especializo en el diseño web e identidad de marca. Mi propósito es tomar tus ideas y transformarlas en una plataforma digital que no solo se vea increíble, sino que realmente trabaje para ti.',
    'Trabajo con marcas y negocios de cualquier rubro. Ya sea que necesites un catálogo interactivo para tu marca de ropa, una landing page de alto impacto para vender tus servicios, el portafolio de tu estudio o el sitio institucional de tu empresa, me encargo de que tu presencia online se vea profesional, moderna y atractiva.',
  ],
  badges: [
    'Diseño 100% a medida',
    'Enfoque en conversión',
    'Estética moderna',
  ],
  imageCaption: 'Maika Martínez · Fundadora & Diseñadora Web',
};

export const SERVICES_CONTENT = {
  eyebrow: 'Servicios',
  titleStart: 'Soluciones pensadas para ',
  titleItalic: 'destacar',
  subtitle:
    'Cada proyecto se diseña desde cero con foco en estética boutique, velocidad y experiencia de usuario para convertir visitas en clientes.',
  items: [
    {
      id: 'web',
      number: '01',
      tag: 'Servicio insignia',
      title: 'Sitios Web a Medida & Catálogos',
      description:
        'Landing pages de alto impacto, sitios institucionales, portafolios y catálogos interactivos (ideal para marcas de ropa, gastronomía, estudios y servicios).',
      highlights: [
        'Diseño 100% personalizado y responsive (desktop + mobile)',
        'Catálogos interactivos con consultas directas a WhatsApp',
        'Estructura estratégica orientada a ventas y consultas',
        'Velocidad optimizada y SEO básico listo para Google',
      ],
      icon: 'MonitorSmartphone',
      featured: true,
      ctaLabel: 'Consultar por mi web',
      whatsappMessage:
        '¡Hola Maika! Me interesa el servicio de Sitios Web a Medida & Catálogos.',
    },
    {
      id: 'identidad',
      number: '02',
      tag: 'Branding',
      title: 'Identidad Visual',
      description:
        'Construcción de marcas magnéticas, paletas, tipografías y coherencia visual para destacar frente a la competencia.',
      highlights: [
        'Logotipo principal, monograma y variaciones',
        'Paleta de colores y sistema tipográfico editorial',
        'Guía de estilo lista para aplicar en web y redes',
      ],
      icon: 'Sparkles',
      featured: false,
      ctaLabel: 'Quiero renovar mi marca',
      whatsappMessage:
        '¡Hola Maika! Me interesa el servicio de Identidad Visual para mi marca.',
    },
    {
      id: 'redes',
      number: '03',
      tag: 'Presencia digital',
      title: 'Gestión de Redes Sociales',
      description:
        'Estrategia visual y contenido alineado a tu web para que tu marca se vea profesional en cada punto de contacto.',
      highlights: [
        'Dirección estética de feed, portadas y destacadas',
        'Plantillas editables y piezas gráficas coherentes',
        'Calendario visual alineado a tus objetivos comerciales',
      ],
      icon: 'Instagram',
      featured: false,
      ctaLabel: 'Alinear mis redes',
      whatsappMessage:
        '¡Hola Maika! Me interesa el servicio de Gestión de Redes Sociales.',
    },
  ],
};

export const PROCESS_CONTENT = {
  eyebrow: 'Mi Proceso',
  titleStart: 'De tu idea a una web ',
  titleItalic: 'lista para vender',
  subtitle:
    'Un paso a paso claro, cercano y sin vueltas para que disfrutes el proceso mientras construimos tu presencia digital.',
  steps: [
    {
      number: '01',
      title: 'Charla inicial & Estrategia',
      description:
        'Entendemos tu negocio, tus objetivos y tu cliente ideal.',
      detail: 'Reunión o intercambio guiado para definir estructura y foco.',
    },
    {
      number: '02',
      title: 'Propuesta Visual',
      description:
        'Definimos la estética, estructura y personalidad de tu web.',
      detail: 'Paleta, tipografía y dirección visual alineadas a tu marca.',
    },
    {
      number: '03',
      title: 'Diseño & Desarrollo',
      description:
        'Construimos una plataforma rápida, adaptable a celulares y lista para convertir.',
      detail: 'Micro-interacciones, pruebas en distintos dispositivos y ajustes.',
    },
    {
      number: '04',
      title: 'Lanzamiento',
      description:
        'Revisión final, puesta en línea y entrega lista para compartir.',
      detail: 'Tu web publicada y acompañada con guía de uso y soporte inicial.',
    },
  ],
};

/**
 * ============================================================================
 * PORTAFOLIO / MI TRABAJO
 * ============================================================================
 * CÓMO REEMPLAZAR POR TUS PROYECTOS REALES:
 * 1. Guardá las capturas/mockups de tus proyectos en `/public/assets/`
 *    (recomendado: formato .webp o .png en proporción 16:10, ej. 1600x1000px).
 * 2. Cambiá la propiedad `image` por la ruta de tu imagen (ej. '/assets/mi-cliente.webp').
 * 3. Editá `title`, `category`, `filterGroup`, `year`, `description` y `tags`.
 * ============================================================================
 */
export const PORTFOLIO_CONTENT = {
  eyebrow: 'Mi Trabajo',
  titleStart: 'Proyectos diseñados para ',
  titleItalic: 'enamorar',
  subtitle:
    'Una selección de plataformas creadas con estética editorial, navegación intuitiva y foco comercial. Cada diseño se adapta 100% a la personalidad de tu marca.',
  categories: ['Todos', 'Gastronomía', 'Indumentaria', 'Servicios'],
  projects: [
    {
      id: 'maison-brioche',
      title: 'Maison Brioche',
      category: 'Gastronomía & Bakery',
      filterGroup: 'Gastronomía',
      year: '2026',
      // Reemplazar por la imagen real de tu proyecto gastronómico en /public/assets/
      image: './assets/proyecto-bakery.jpg',
      description:
        'Sitio web editorial con carta interactiva y pedidos directos por WhatsApp para pastelería artesanal de especialidad.',
      tags: ['Sitio Web', 'Menú Interactivo', 'UX/UI'],
    },
    {
      id: 'noire-studio',
      title: 'NOIRÉ Indumentaria',
      category: 'Indumentaria & Catálogo',
      filterGroup: 'Indumentaria',
      year: '2026',
      // Reemplazar por la imagen real de tu catálogo de indumentaria en /public/assets/
      image: './assets/proyecto-indumentaria.jpg',
      description:
        'Catálogo web interactivo con filtros por colección, guía de talles y experiencia fluida pensada para compras desde el celular.',
      tags: ['Catálogo Web', 'Mobile First', 'Lookbook'],
    },
    {
      id: 'vertice-arquitectura',
      title: 'Vértice Estudio',
      category: 'Servicios Profesionales',
      filterGroup: 'Servicios',
      year: '2026',
      // Reemplazar por la imagen real de tu landing de servicios en /public/assets/
      image: './assets/proyecto-servicios.jpg',
      description:
        'Landing page de alta conversión para estudio de arquitectura y consultoría, diseñada para posicionar autoridad y agendar reuniones.',
      tags: ['Landing Page', 'Conversión', 'Estrategia'],
    },
  ],
};

export const FAQ_CONTENT = {
  eyebrow: 'Consultas Frecuentes',
  titleStart: 'Todo lo que necesitás ',
  titleItalic: 'saber',
  subtitle:
    'Respuestas claras a las dudas más comunes antes de empezar a trabajar juntas en tu proyecto.',
  items: [
    {
      id: 'faq-tiempo',
      question: '¿Cuánto tarda el diseño de una web?',
      answer:
        'Depende del alcance del proyecto. Una landing page o sitio institucional suele estar lista entre 2 y 3 semanas desde que recibimos el material inicial; un catálogo interactivo o sitio con identidad completa puede tomar entre 3 y 4 semanas. Siempre te paso un cronograma claro antes de empezar.',
    },
    {
      id: 'faq-material',
      question: '¿Necesito tener ya mi logo o textos?',
      answer:
        '¡No hace falta que tengas todo resuelto! Si todavía no contás con logo o identidad visual, podemos incluirla en tu propuesta. Y respecto a los textos, te envío una guía simple con preguntas clave para ayudarte a estructurar el contenido de forma clara y persuasiva.',
    },
    {
      id: 'faq-mobile',
      question: '¿La web se adapta a celulares?',
      answer:
        'Sí, al 100%. Hoy la mayoría de las personas llegan desde Instagram o WhatsApp desde el teléfono, por eso diseñamos con enfoque Mobile-First: tu web se ve impecable, carga rápido y es súper cómoda de navegar tanto en celular como en tablet o computadora.',
    },
    {
      id: 'faq-inicio',
      question: '¿Cómo coordinamos para empezar?',
      answer:
        'Podés escribirme directamente por WhatsApp o completar el formulario de abajo contándome de qué se trata tu marca. Te respondo a la brevedad para agendar una breve charla inicial, enviarte una propuesta a medida y reservar tu fecha en agenda.',
    },
  ],
};

export const CONTACT_CONTENT = {
  eyebrow: 'Contacto',
  titleStart: '¿Lista para llevar tu marca al ',
  titleItalic: 'siguiente nivel?',
  subtitle:
    'Contame sobre tu proyecto y diseñemos juntas una presencia digital moderna, estratégica y hecha a tu medida.',
  whatsappButton: 'Hablar por WhatsApp',
  serviceOptions: [
    'Sitio Web a Medida / Landing Page',
    'Catálogo Interactivo',
    'Identidad Visual',
    'Gestión de Redes Sociales',
    'Pack Web + Identidad Visual',
  ],
};
