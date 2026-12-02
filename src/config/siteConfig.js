/**
 * CONFIGURACIÓN CENTRAL DE AGROPULSE WEB
 * ---------------------------------------------------------------------------
 * Edita únicamente este archivo para actualizar tu enlace a la app,
 * número de WhatsApp, correo comercial, teléfono o redes sociales.
 */
export const siteConfig = {
  brand: {
    name: "AgroPulse",
    tagline: "Inteligencia Agrícola en Campo",
    shortDescription:
      "Plataforma diseñada junto a productores y coordinadores para ordenar riego, clima, cosecha, empaque, bodegas e inocuidad sin frenar el ritmo del campo.",
    year: new Date().getFullYear(),
  },

  links: {
    // URL productiva actual de AgroPulse (cámbiala a https://app.tudominio.mx cuando conectes dominio propio)
    appUrl: "https://agropulse-frontend-50f8.onrender.com",

    // Número de WhatsApp con código de país, sin signos ni espacios (ej. 526671234567)
    whatsappNumber: "526670000000",
    whatsappDefaultMessage:
      "Hola, me interesa contratar AgroPulse para nuestra operación agrícola y conocer el proceso de activación.",

    // Contacto comercial visible
    email: "contacto@agropulse.mx",
    phoneDisplay: "+52 (667) 000 0000",
    location: "Culiacán, Sinaloa · Atención a todo México y Latinoamérica",
  },

  // Deja vacío "" cualquier red que no quieras mostrar en el pie de página
  social: {
    instagram: "",
    linkedin: "",
    youtube: "",
  },
};

export function buildWhatsAppUrl(customMessage) {
  const digits = (siteConfig.links.whatsappNumber || "").replace(/\D/g, "");
  const text = encodeURIComponent(customMessage || siteConfig.links.whatsappDefaultMessage);
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildMailtoUrl(subject, body) {
  const to = siteConfig.links.email;
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  return `mailto:${to}?${params.toString()}`;
}
