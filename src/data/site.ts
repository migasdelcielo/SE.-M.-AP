import { clinica } from './clinica';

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

export interface HeroPrimaryCta {
  readonly label: string;
}

export interface HeroSecondaryCta {
  readonly label: string;
  readonly href: string;
}

export const siteData = {
  brand: {
    shortName: clinica.nombre,
    fullName: clinica.nombreCompleto,
    tagline: 'Clínica Médica Privada en Apóstoles, Misiones',
    description:
      'Institución médica privada dedicada al cuidado integral de la salud en Apóstoles, Misiones. Contamos con consultorios externos, internación, quirófano, obstetricia con recepción del recién nacido, diagnóstico por imágenes y guardia médica las 24 horas.',
    location: clinica.direccion,
    logo: {
      src: '/images/logo-semap.webp',
      alt: `Logo oficial de ${clinica.nombre} — ${clinica.nombreCompleto}`,
    },
  },

  seo: {
    title: `${clinica.nombre} | ${clinica.nombreCompleto} — Clínica y Guardia 24 hs en Apóstoles, Misiones`,
    description:
      'Clínica médica en Apóstoles, Misiones. Guardia médica 24 hs, consultorios externos de 7:00 a 21:00 hs por orden de llegada, internación, quirófano, obstetricia, ecografías y rayos X. Consultá horarios y servicios por WhatsApp.',
    locale: 'es_AR',
    region: 'AR-N',
    placename: 'Apóstoles, Misiones',
    ogImage: '/images/clinic-hero.jpg',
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
      'En SE. M. AP. reunimos consultorios externos, internación, quirófano, obstetricia con recepción del recién nacido y diagnóstico por imágenes en un entorno moderno, seguro y cercano para vos y tu familia.',
    primaryCta: {
      label: 'Contactar por WhatsApp',
    } as HeroPrimaryCta,
    secondaryCta: {
      label: 'Ver especialidades',
      href: '#especialistas',
    } as HeroSecondaryCta,
    image: {
      // Reemplazar /public/images/clinic-hero.jpg por fotografía oficial de la clínica y cambiar esIlustrativa a false
      src: '/images/clinic-hero.jpg',
      alt: 'Recepción y pasillo moderno de atención médica de SE. M. AP. en Apóstoles, Misiones',
      caption: 'Atención médica integral • Apóstoles, Misiones',
      esIlustrativa: true,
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
        description: `${clinica.horarios.generalCorto} • Presencial por orden de llegada.`,
        icon: 'clock',
        accent: 'primary',
      },
      {
        id: 'diagnostico-internacion',
        title: 'Diagnóstico e Internación',
        description: 'Quirófano, Obstetricia, Ecografías y Rayos X.',
        icon: 'hospital',
        accent: 'secondary',
      },
    ] as readonly HeroHighlight[],
  },
} as const;
