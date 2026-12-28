// Medición de visitas con Google Analytics 4.
// Se activa solo si existe REACT_APP_GA_ID (ver README) y el visitante acepta.
const GA_ID = process.env.REACT_APP_GA_ID;
const CLAVE = "artico-medicion";

export const medicionDisponible = Boolean(GA_ID);

export const leerDecision = () => {
  try {
    return window.localStorage.getItem(CLAVE);
  } catch {
    return null;
  }
};

export const guardarDecision = (decision) => {
  try {
    window.localStorage.setItem(CLAVE, decision);
  } catch {
    // Sin almacenamiento disponible: la decisión vale solo para esta visita.
  }
};

// GA4 registra solo los cambios de página del sitio (medición mejorada),
// por eso aquí no se envía "page_view" a mano: se contaría dos veces.
export const iniciarMedicion = () => {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
};

// Nunca enviar aquí nombres, teléfonos ni correos: Google lo prohíbe.
export const registrarEvento = (nombre, datos = {}) => {
  if (window.gtag) window.gtag("event", nombre, datos);
};
