export interface ClinicaHorarios {
  readonly general: string;
  readonly generalCorto: string;
  readonly guardia: string;
  readonly guardiaCorta: string;
}

export interface ClinicaConfig {
  readonly nombre: string;
  readonly nombreCompleto: string;
  readonly direccion: string;
  readonly whatsappNumero: string;
  readonly whatsappVisible: string;
  readonly telefonoFijo: string;
  readonly telefonoHref: string;
  readonly email: string;
  readonly emailHref: string;
  readonly horarios: ClinicaHorarios;
  readonly googleMapsEmbedUrl: string;
}

export const clinica: ClinicaConfig = {
  nombre: 'SE. M. AP.',
  nombreCompleto: 'Servicios Médicos Apóstoles',
  // Reemplazar con la calle y altura exacta de la clínica (ej: "Av. Sarmiento 1234, Apóstoles, Misiones, Argentina")
  direccion: 'Apóstoles, Misiones, Argentina',
  // Reemplazar con el número oficial de WhatsApp (formato internacional sin + ni espacios)
  whatsappNumero: '5493758000000',
  whatsappVisible: '+54 9 3758 00-0000',
  telefonoFijo: '(03758) 000-000',
  telefonoHref: 'tel:+543758000000',
  email: 'contacto@semap.com.ar',
  emailHref: 'mailto:contacto@semap.com.ar',
  horarios: {
    general: 'Todos los días de 7:00 a 21:00 hs',
    generalCorto: '7:00 a 21:00 hs',
    guardia: 'Guardia Médica las 24 hs',
    guardiaCorta: 'Guardia 24 hs',
  },
  // Reemplazar con la URL del pin exacto de la clínica desde Google Maps ("Compartir -> Incorporar un mapa")
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Ap%C3%B3stoles%2C%20Misiones%2C%20Argentina&t=&z=14&ie=UTF8&iwloc=&output=embed',
};

export function getWhatsappUrl(mensaje?: string): string {
  const base = `https://wa.me/${clinica.whatsappNumero}`;
  if (!mensaje) return base;
  return `${base}?text=${encodeURIComponent(mensaje)}`;
}
