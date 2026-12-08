import type { IconName } from '../components/Icon.astro';

export interface ServicioEquipamiento {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly icon: IconName;
  readonly accent: 'primary' | 'secondary';
}

export interface InstalacionBloque {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly image: {
    readonly src: string;
    readonly alt: string;
    readonly badge: string;
    readonly esIlustrativa?: boolean;
  };
  readonly icon: IconName;
}

export const equipamientoData = {
  eyebrow: 'Tecnología y Diagnóstico',
  title: 'Equipamiento Médico y Áreas de Atención',
  subtitle:
    'Integramos diagnóstico por imágenes, áreas de internación, cirugía y consultorios externos para ofrecer respuestas médicas oportunas y precisas en Apóstoles.',
  items: [
    {
      id: 'recepcion-recien-nacido',
      title: 'Recepción del Recién Nacido',
      description:
        'Equipamiento básico esencial y asistencia médica preparada para la recepción del recién nacido, primeros controles y atención de las patologías neonatales más frecuentes.',
      category: 'Atención Neonatal Básica',
      icon: 'baby',
      accent: 'secondary',
    },
    {
      id: 'obstetricia',
      title: 'Obstetricia',
      description:
        'Seguimiento integral del embarazo, sala de partos preparada y acompañamiento materno cercano en cada etapa antes, durante y después del nacimiento.',
      category: 'Salud Materno-Infantil',
      icon: 'heart-pulse',
      accent: 'primary',
    },
    {
      id: 'ecografias',
      title: 'Ecografías',
      description:
        'Diagnóstico por imágenes de alta resolución para estudios generales, abdominales, cardiovasculares y controles obstétricos con informes ágiles.',
      category: 'Diagnóstico por Imágenes',
      icon: 'activity',
      accent: 'secondary',
    },
    {
      id: 'rayos-x',
      title: 'Rayos X',
      description:
        'Radiología digital rápida y precisa integrada con nuestra guardia médica y consultorios externos para acelerar el diagnóstico clínico.',
      category: 'Diagnóstico por Imágenes',
      icon: 'scan',
      accent: 'primary',
    },
    {
      id: 'consultorios-externos',
      title: 'Consultorios Externos',
      description:
        'Espacios modernos y equipados para atención médica programada de 7:00 a 21:00 hs, con múltiples especialidades en un mismo lugar.',
      category: 'Atención Ambulatoria',
      icon: 'stethoscope',
      accent: 'secondary',
    },
  ] as readonly ServicioEquipamiento[],
  guardiaCard: {
    badge: 'Urgencias • 24 hs',
    title: 'Guardia Médica 24 hs',
    description:
      'Atención médica permanente las 24 horas, todos los días del año, respaldada por diagnóstico por imágenes, internación y quirófano ante cualquier urgencia.',
    primaryCtaLabel: 'Consultar por WhatsApp',
    secondaryCtaLabel: 'Ver ubicación y contacto',
    secondaryCtaHref: '#contacto',
  },
} as const;

export const instalacionesData = {
  eyebrow: 'Infraestructura',
  title: 'Nuestras Instalaciones',
  subtitle:
    'Espacios diseñados bajo estándares de bioseguridad, tecnología médica actualizada y confort para cuidar tanto al paciente como a su familia.',
  blocks: [
    {
      id: 'habitaciones-internacion',
      eyebrow: 'Internación General',
      title: 'Habitaciones de Internación',
      description:
        'Pensadas para brindar tranquilidad, privacidad y bienestar durante la recuperación. Cada habitación combina asistencia clínica constante con un entorno cálido y funcional para el paciente y sus acompañantes.',
      features: [
        'Habitaciones privadas y equipadas con camas articuladas y gases medicinales',
        'Ambiente climatizado, luminoso y diseñado para un descanso seguro',
        'Atención y control de enfermería permanente las 24 horas',
        'Espacio cómodo destinado para acompañante y contención familiar',
      ],
      image: {
        // Reemplazar /public/images/internacion.jpg por fotografía real de SE. M. AP. y cambiar esIlustrativa a false
        src: '/images/internacion.jpg',
        alt: 'Habitación privada de internación equipada y luminosa en SE. M. AP.',
        badge: 'Internación • Confort y cuidado 24 hs',
        esIlustrativa: true,
      },
      icon: 'bed',
    },
    {
      id: 'quirofano',
      eyebrow: 'Área Quirúrgica',
      title: 'Quirófano',
      description:
        'Preparado para cirugías programadas y de urgencia bajo estrictos protocolos de bioseguridad, asepsia y control anestesiológico, garantizando respaldo técnico y humano en cada intervención.',
      features: [
        'Equipamiento quirúrgico moderno para procedimientos programados y de urgencia',
        'Monitoreo multiparamétrico continuo de signos vitales durante la cirugía',
        'Estrictas normas de bioseguridad y esterilización controlada de instrumental',
        'Área dedicada de recuperación postoperatoria con supervisión médica',
      ],
      image: {
        // Reemplazar /public/images/quirofano.jpg por fotografía real del quirófano de SE. M. AP. y cambiar esIlustrativa a false
        src: '/images/quirofano.jpg',
        alt: 'Quirófano moderno equipado con tecnología quirúrgica y monitoreo en SE. M. AP.',
        badge: 'Bioseguridad • Cirugías programadas y de urgencia',
        esIlustrativa: true,
      },
      icon: 'shield-plus',
    },
  ] as readonly InstalacionBloque[],
} as const;
