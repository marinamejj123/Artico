// Datos de contacto: se cambian solo aquí y se actualizan en todo el sitio.
export const EMPRESA = {
  nombre: "ARTICO S.R.L.",
  ciudad: "Santa Cruz, Bolivia",
  horario: "Lunes a viernes, 8:00 a 17:00",
  // Número que recibe los mensajes de WhatsApp (código de país + número, sin "+").
  whatsapp: "59171093843",
  telefonos: [
    { etiqueta: "Ventas 1", visible: "67709689", enlace: "+59167709689" },
    { etiqueta: "Ventas 2", visible: "71093843", enlace: "+59171093843" },
  ],
  correo: "contacto@artico.com",
  // Pega aquí la dirección de cada red. Las que estén vacías no se muestran.
  redes: {
    Facebook: "",
    Instagram: "",
    LinkedIn: "",
  },
};

export const enlaceWhatsApp = (mensaje) =>
  `https://wa.me/${EMPRESA.whatsapp}?text=${encodeURIComponent(mensaje)}`;
