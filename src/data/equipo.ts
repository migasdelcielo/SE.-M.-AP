import type { IconName } from '../components/Icon.astro';

export interface Especialista {
  readonly id: string;
  readonly nombre: string;
  readonly especialidad: string;
  readonly matricula: string;
  readonly diasAtencion: string;
  readonly foto?: string;
}

export interface PersonalArea {
  readonly id: string;
  readonly area: string;
  readonly descripcion: string;
  readonly integrantes: readonly string[];
  readonly horario: string;
  readonly esGuardia24?: boolean;
  readonly icon: IconName;
  readonly foto?: string;
}

export const especialistasHeader = {
  eyebrow: 'Staff Médico',
  title: 'Nuestros Especialistas',
  subtitle:
    'Contamos con profesionales comprometidos con tu salud y la de tu familia. Consultá la disponibilidad de turnos en nuestros consultorios externos de 7:00 a 21:00 hs.',
} as const;

/**
 * Datos de ejemplo — reemplazar con el plantel médico oficial de SE. M. AP.
 * Para agregar la fotografía de un profesional, guardarla en /public/images/equipo/
 * y completar la propiedad opcional `foto` (ej: '/images/equipo/dra-benitez.jpg').
 */
export const especialistas: readonly Especialista[] = [
  {
    id: 'dra-benitez',
    nombre: 'Dra. María Laura Benítez',
    especialidad: 'Clínica Médica',
    matricula: 'M.P. 0001',
    diasAtencion: 'Lunes a Viernes • 8:00 a 13:00 hs',
  },
  {
    id: 'dr-ramirez',
    nombre: 'Dr. Carlos Eduardo Ramírez',
    especialidad: 'Obstetricia y Ginecología',
    matricula: 'M.P. 0002',
    diasAtencion: 'Lunes, Miércoles y Viernes • 15:00 a 20:00 hs',
  },
  {
    id: 'dra-gomez',
    nombre: 'Dra. Valeria Soledad Gómez',
    especialidad: 'Pediatría y Neonatología',
    matricula: 'M.P. 0003',
    diasAtencion: 'Martes y Jueves • 9:00 a 14:00 hs',
  },
  {
    id: 'dr-silva',
    nombre: 'Dr. Martín Alejandro Silva',
    especialidad: 'Cirugía General',
    matricula: 'M.P. 0004',
    diasAtencion: 'Lunes y Jueves • 16:00 a 20:30 hs',
  },
  {
    id: 'dra-morales',
    nombre: 'Dra. Cecilia Beatriz Morales',
    especialidad: 'Diagnóstico por Imágenes',
    matricula: 'M.P. 0005',
    diasAtencion: 'Lunes a Viernes • 8:30 a 17:00 hs',
  },
  {
    id: 'dr-duarte',
    nombre: 'Dr. Javier Ignacio Duarte',
    especialidad: 'Cardiología',
    matricula: 'M.P. 0006',
    diasAtencion: 'Martes, Miércoles y Viernes • 14:00 a 19:30 hs',
  },
];

export const personalHeader = {
  eyebrow: 'Calidad Humana',
  title: 'Personal de Trabajo',
  subtitle:
    'Detrás de cada consulta, estudio o internación hay un equipo multidisciplinario que sostiene con vocación la atención diaria y las guardias médicas las 24 horas.',
} as const;

/**
 * Datos de ejemplo — reemplazar por los nombres o conformación oficial de cada área.
 * Para sumar una foto grupal del área, guardarla en /public/images/equipo/
 * y completar `foto` (ej: '/images/equipo/enfermeria.jpg').
 */
export const personalAreas: readonly PersonalArea[] = [
  {
    id: 'enfermeria',
    area: 'Enfermería 24 hs',
    descripcion:
      'Brinda cuidado directo, administración de tratamientos y monitoreo constante en habitaciones de internación, guardia médica y sala de neonatología, priorizando la contención humana.',
    integrantes: [
      'Licenciados/as en Enfermería (turnos rotativos)',
      'Enfermeros/as de Guardia Activa e Internación',
      'Asistencia especializada en Neonatología',
    ],
    horario: 'Guardia activa 24 hs',
    esGuardia24: true,
    icon: 'heart-pulse',
  },
  {
    id: 'recepcion-turnos',
    area: 'Recepción y Turnos',
    descripcion:
      'Primer punto de contacto de la clínica. Coordina turnos presenciales y por WhatsApp, admisión de pacientes, orientación en sala de espera y trámites con obras sociales y particulares.',
    integrantes: [
      'Admisión y Atención al Paciente',
      'Gestión de Turnos y Consultorios',
      'Facturación y Obras Sociales',
    ],
    horario: '7:00 a 21:00 hs',
    icon: 'clipboard-list',
  },
  {
    id: 'tecnicos-diagnostico',
    area: 'Técnicos en Rayos X y Diagnóstico',
    descripcion:
      'Equipo técnico capacitado en radiología digital y asistencia en diagnóstico por imágenes, asegurando estudios precisos y tiempos de respuesta ágiles para consultorios y urgencias.',
    integrantes: [
      'Técnicos Radiólogos Matriculados',
      'Asistentes de Ecografía y Diagnóstico',
      'Soporte de Imágenes para Guardia',
    ],
    horario: '7:00 a 21:00 hs • Guardia pasiva 24 hs',
    icon: 'scan',
  },
  {
    id: 'instrumentacion-quirofano',
    area: 'Instrumentación Quirúrgica y Quirófano',
    descripcion:
      'Acompaña al cuerpo médico en cirugías programadas y de urgencia, velando por la esterilización, el orden del bloque quirúrgico y el cumplimiento estricto de los protocolos de bioseguridad.',
    integrantes: [
      'Instrumentadores/as Quirúrgicos/as',
      'Área de Esterilización y Bioseguridad',
      'Asistencia en Recuperación Postoperatoria',
    ],
    horario: 'Cirugías programadas y urgencias 24 hs',
    esGuardia24: true,
    icon: 'shield-plus',
  },
];
