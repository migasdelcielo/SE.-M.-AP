export interface ModalidadCobertura {
  readonly id: string;
  readonly titulo: string;
  readonly detalle: string;
}

export interface ConvenioCobertura {
  readonly nombre: string;
  readonly logo?: string;
}

export interface FaqItem {
  readonly id: string;
  readonly pregunta: string;
  readonly respuesta: string;
}

export const coberturasData = {
  eyebrow: 'Coberturas Médicas',
  title: 'Atención a Obras Sociales y Particulares',
  subtitle:
    'Recibimos pacientes particulares y obras sociales con convenio vigente. Consultá con nuestra recepción los requisitos de autorización antes de acercarte a tu consulta o estudio.',
  ctaLabel: 'Consultar mi cobertura por WhatsApp',
  modalidades: [
    {
      id: 'obras-sociales',
      titulo: 'Obras Sociales y Prepagas',
      detalle: 'Verificá convenios vigentes y órdenes requeridas.',
    },
    {
      id: 'particulares',
      titulo: 'Atención Particular',
      detalle: 'Consultorios externos, estudios y guardia 24 hs.',
    },
    {
      id: 'autorizaciones',
      titulo: 'Orientación en Recepción',
      detalle: 'Te asesoramos por WhatsApp de 7:00 a 21:00 hs.',
    },
  ] as readonly ModalidadCobertura[],
  /**
   * Cuando la dirección confirme los convenios activos (ej: IPS Misiones, PAMI, OSDE),
   * agregalos acá para que se muestren automáticamente como insignias o logos.
   */
  convenios: [] as readonly ConvenioCobertura[],
  notaLegal:
    'Los convenios, coseguros y requisitos de autorización pueden actualizarse según cada plan. Consultá vigencia con recepción antes de asistir.',
} as const;

export const faqData = {
  eyebrow: 'Preguntas Frecuentes',
  title: 'Resolvé tus dudas antes de venir',
  subtitle:
    'Respuestas rápidas sobre la modalidad de atención, estudios de diagnóstico por imágenes, coberturas y urgencias en SE. M. AP.',
  items: [
    {
      id: 'como-pedir-turno',
      pregunta: '¿Cómo funcionan los turnos para consultorios externos?',
      respuesta:
        'Los turnos no se otorgan por teléfono ni por WhatsApp. La atención en consultorios externos es únicamente presencial y por orden de llegada (todos los días de 7:00 a 21:00 hs). Antes de acercarte, podés escribirnos por WhatsApp para consultar los días y horarios en que atiende cada especialidad (Clínica Médica, Pediatría, Ginecología y Obstetricia o Kinesiología).',
    },
    {
      id: 'guardia-sin-turno',
      pregunta: '¿La Guardia Médica atiende las 24 horas sin turno previo?',
      respuesta:
        'Sí. La Guardia Médica funciona las 24 horas, todos los días del año, con atención por prioridad clínica. Ante una urgencia o emergencia médica, acercate directamente a la clínica.',
    },
    {
      id: 'que-llevar',
      pregunta: '¿Qué documentación debo llevar a una consulta o estudio?',
      respuesta:
        'Recordá traer tu DNI, credencial de obra social o prepaga (si corresponde), orden médica vigente en caso de Ecografías o Rayos X y estudios anteriores si los tenés para seguimiento.',
    },
    {
      id: 'obras-sociales-particulares',
      pregunta: '¿Atienden tanto a pacientes particulares como por obra social?',
      respuesta:
        'Sí. Atendemos de forma particular y a través de obras sociales con convenio vigente. Te recomendamos consultar la vigencia de tu cobertura y eventuales coseguros por WhatsApp antes de asistir.',
    },
    {
      id: 'horarios-administracion',
      pregunta: '¿En qué horario funcionan la administración y los estudios?',
      respuesta:
        'La recepción, la atención presencial por orden de llegada, los trámites administrativos y los consultorios externos funcionan todos los días de 7:00 a 21:00 hs. El servicio de Guardia Médica permanece activo las 24 horas.',
    },
  ] as readonly FaqItem[],
} as const;
