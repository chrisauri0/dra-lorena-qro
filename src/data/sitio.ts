export const sitio = {
  nombre: "Dra. Lorena Candelas Huerta",
  especialidad: "Ginecología y Obstetricia",
  telefono: "+524424499744",
  telefonoVisible: "442 449 9744",
  whatsapp: "524424499744", // 52 + 10 dígitos, sin "+" ni espacios
  correo: "lorenacandelas65@gmail.com", // TODO: correo para privacidad y contacto
  direccion: {
    lugar: "Torre Médica Santiago",
    calle: "Camino a los Olvera 315, Colinas del Bosque",
    ciudad: "Corregidora, Qro., C.P. 76904",
    interior: "Piso 2, Módulo I, Consultorio 22",
    municipio: "Corregidora",
    estado: "Querétaro",
    cp: "76904",
  },
  cedulas: "09271252 · 6319921",
  cofepris: "2522015036X00105",
};

const busquedaMapa =
  "Torre Médica Santiago, Camino a los Olvera 315, Corregidora, Querétaro";
export const mapaUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(busquedaMapa);
export const mapaEmbed =
  "https://www.google.com/maps?output=embed&q=" +
  encodeURIComponent(busquedaMapa);

export const secciones = [
  ["/#consulta", "Consulta"],
  ["/#servicios", "Servicios"],
  ["/#nacimiento", "Nacimiento respetado"],
  ["/#doctora", "La doctora"],
  ["/#ubicacion", "Ubicación"],
];
