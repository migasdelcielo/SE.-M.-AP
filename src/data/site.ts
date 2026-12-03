export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface HeroHighlight {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: 'emergency' | 'clock' | 'hospital';
  readonly accent: 'emergency' | 'primary' | 'secondary';
}

export const siteData = {
  brand: {
    shortName: 'SE. M. AP.',
    fullName: 'Servicios Médicos Apóstoles',
    tagline: 'Clínica Médica Privada en Apóstoles, Misiones',
    description:
      'Institución médica privada dedicada al cuidado integral de la salud en Apóstoles, Misiones. Contamos con consultorios externos, internación, quirófano, neonatología, diagnóstico por imágenes y guardia médica las 24 horas.',
    location: 'Apóstoles, Misiones, Argentina',
    logo: {
      src: '/images/logo-semap.webp',
      alt: 'Logo oficial de SE. M. AP. — Servicios Médicos Apóstoles',
    },
  },

  seo: {
    title:
      'SE. M. AP. | Servicios Médicos Apóstoles — Clínica y Guardia 24 hs en Apóstoles, Misiones',
    description:
      'Clínica médica en Apóstoles, Misiones. Guardia médica 24 hs, consultorios externos de 7:00 a 21:00 hs, internación, quirófano, neonatología, ecografías y rayos X. Solicitá tu turno por WhatsApp.',
    locale: 'es_AR',
    region: 'AR-N',
    placename: 'Apóstoles, Misiones',
    ogImage: '/images/clinic-hero.jpg',
  },

  contact: {
    address: 'Apóstoles, Misiones, Argentina',
    phoneDisplay: '+54 3758 00-0000',
    phoneHref: 'tel:+543758000000',
    whatsappDisplay: '+54 9 3758 00-0000',
    whatsappUrl: 'https://wa.me/5493758000000',
    email: 'contacto@semap.com.ar',
    emailHref: 'mailto:contacto@semap.com.ar',
  },

  hours: {
    generalLabel: 'Atención General y Consultorios',
    generalTime: '7:00 a 21:00 hs',
    emergencyLabel: 'Guardia Médica',
    emergencyShort: 'Guardia 24 hs',
    emergencyTime: '24 horas, todos los días',
  },

  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios y Equipos', href: '#equipamiento' },
    { label: 'Instalaciones', href: '#instalaciones' },
    { label: 'Especialistas', href: '#especialistas' },
    { label: 'Equipo', href: '#personal' },
    { label: 'Contacto', href: '#contacto' },
  ] as readonly NavItem[],

  hero: {
    eyebrow: 'Apóstoles, Misiones • Atención integral de la salud',
    headline: 'Cuidamos tu salud con tecnología médica y atención las 24 horas',
    subtitle:
      'En SE. M. AP. reunimos consultorios externos, internación, quirófano, neonatología y diagnóstico por imágenes en un entorno moderno, seguro y cercano para vos y tu familia.',
    primaryCta: {
      label: 'Solicitar turno por WhatsApp',
      href: 'https://wa.me/5493758000000',
    },
    secondaryCta: {
      label: 'Ver especialidades',
      href: '#especialistas',
    },
    image: {
      // Reemplazar /public/images/clinic-hero.jpg por fotografía oficial de la clínica
      src: '/images/clinic-hero.jpg',
      alt: 'Recepción y pasillo moderno de atención médica de SE. M. AP. en Apóstoles, Misiones',
      caption: 'Atención médica integral • Apóstoles, Misiones',
    },
    highlights: [
      {
        id: 'guardia-medica',
        title: 'Guardia Médica',
        description: '24 horas, todos los días.',
        icon: 'emergency',
        accent: 'emergency',
      },
      {
        id: 'atencion-general',
        title: 'Atención General y Consultorios',
        description: '7:00 a 21:00 hs.',
        icon: 'clock',
        accent: 'primary',
      },
      {
        id: 'diagnostico-internacion',
        title: 'Diagnóstico e Internación',
        description: 'Quirófano, Neonatología, Ecografías y Rayos X.',
        icon: 'hospital',
        accent: 'secondary',
      },
    ] as readonly HeroHighlight[],
  },
} as const;
