import type { IconName } from '../components/Icon.astro';

export interface Especialista {
  readonly id: string;
  readonly nombre: string;
  readonly especialidad: string;
  readonly matricula?: string;
  readonly diasAtencion: string;
  readonly descripcion?: string;
  readonly icon?: IconName;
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
    'Contamos con cuatro áreas principales de atención presencial por orden de llegada. Consultá los días y horarios de cada especialidad de 7:00 a 21:00 hs.',
} as const;

/**
 * Plantel de las 4 especialidades principales de SE. M. AP.
 * Cuando dispongas de los datos oficiales de cada profesional, reemplazá `nombre`,
 * descomentá `matricula` (ej: 'M.P. 0000'), actualizá `diasAtencion` y opcionalmente
 * sumá `foto` (ej: '/images/equipo/nombre.jpg').
 */
export const especialistas: readonly Especialista[] = [
  {
    id: 'clinica-medica',
    nombre: 'Médico Clínico',
    especialidad: 'Clínica Médica',
    // matricula: 'M.P. 0000',
    diasAtencion: 'Atención en consultorios • 7:00 a 21:00 hs (consultar días)',
    descripcion:
      'Evaluación integral de adultos, controles preventivos, seguimiento de enfermedades crónicas y derivaciones oportunas.',
    icon: 'stethoscope',
  },
  {
    id: 'pediatria',
    nombre: 'Médico Pediatra',
    especialidad: 'Pediatría',
    // matricula: 'M.P. 0000',
    diasAtencion: 'Atención en consultorios • 7:00 a 21:00 hs (consultar días)',
    descripcion:
      'Control de niño sano, seguimiento del crecimiento, vacunación y atención de patologías pediátricas frecuentes.',
    icon: 'baby',
  },
  {
    id: 'ginecologia-obstetricia',
    nombre: 'Especialista en Ginecología y Obstetricia',
    especialidad: 'Ginecología y Obstetricia',
    // matricula: 'M.P. 0000',
    diasAtencion: 'Atención en consultorios • 7:00 a 21:00 hs (consultar días)',
    descripcion:
      'Controles ginecológicos de rutina, seguimiento integral del embarazo, asistencia obstétrica y cuidado materno.',
    icon: 'heart-pulse',
  },
  {
    id: 'kinesiologia',
    nombre: 'Profesional en Kinesiología',
    especialidad: 'Kinesiología',
    // matricula: 'M.P. 0000',
    diasAtencion: 'Atención en consultorios • 7:00 a 21:00 hs (consultar días)',
    descripcion:
      'Rehabilitación traumatológica, motora y respiratoria con sesiones personalizadas para la recuperación funcional.',
    icon: 'activity',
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
      'Brinda cuidado directo, administración de tratamientos y monitoreo constante en habitaciones de internación, guardia médica y cuidados iniciales del recién nacido, priorizando la contención humana.',
    integrantes: [
      'Licenciados/as en Enfermería (turnos rotativos)',
      'Enfermeros/as de Guardia Activa e Internación',
      'Asistencia en obstetricia y cuidados iniciales del recién nacido',
    ],
    horario: 'Guardia activa 24 hs',
    esGuardia24: true,
    icon: 'heart-pulse',
  },
  {
    id: 'recepcion-admision',
    area: 'Recepción y Admisión',
    descripcion:
      'Primer punto de contacto de la clínica. Realiza la admisión presencial por orden de llegada, orientación en sala de espera, consultas informativas por WhatsApp y trámites con obras sociales y particulares.',
    integrantes: [
      'Admisión y Atención al Paciente',
      'Atención Presencial por Orden de Llegada',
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
