// Datos de marca en un solo lugar. Cambia aquí y se actualiza todo el sitio.
export const BRAND = {
  name: 'Nexus',
  tagline: 'Tecnología que protege. Tranquilidad que perdura.',
  whatsapp: '573197803222',
  phoneDisplay: '+57 319 780 3222',
  city: 'Cúcuta, Norte de Santander',
  // Cuando tengas el logo: súbelo a /public (ej. logo.png) y escribe '/logo.png'
  logoFile: null,
};

export const waLink = (msg = 'Hola, quiero información sobre los servicios de Nexus.') =>
  `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`;
