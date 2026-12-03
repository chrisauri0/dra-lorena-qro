import { sitio } from './sitio';

export const mensajeBase = 'Hola, doctora. Quiero agendar una cita.';

// La clave es el valor de utm_campaign en la URL del anuncio
export const campanas: Record<string, string> = {
  embarazo: 'Hola, doctora. Quiero agendar una cita de control de embarazo.',
  laparoscopia: 'Hola, doctora. Quiero una valoración para cirugía laparoscópica.',
  papanicolaou: 'Hola, doctora. Quiero agendar un papanicolaou y colposcopia.',
  anticoncepcion: 'Hola, doctora. Quiero orientación sobre métodos anticonceptivos.',
};

export const enlaceWhatsApp = (mensaje: string = mensajeBase) =>
  `https://wa.me/${sitio.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export function mensajePara(busqueda: string) {
  const clave = new URLSearchParams(busqueda).get('utm_campaign')?.toLowerCase() ?? '';
  return Object.hasOwn(campanas, clave) ? campanas[clave] : mensajeBase;
}
