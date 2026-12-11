/*
  Trabajos de Tukma como equipo (para clientes).
  Cada trabajo es una estrella en la sección "Trabajos" de la home.

  Para sumar uno nuevo:
  1. Sacar dos capturas del sitio (compu 1280px de ancho y celular 390px) y guardarlas en /public/trabajos.
  2. Agregar un objeto acá. x, y = posición de la estrella en el cielo (en %, de 0 a 100).
     Conviene dejarlas en la mitad de arriba, porque la ficha ocupa la parte de abajo.
  3. Los campos que estén vacíos (destacados, stack) no se muestran.
*/
export const trabajos = [
  {
    nombre: 'Leozadaa Store',
    url: 'https://leozdd7store.com',
    dominio: 'leozdd7store.com',
    anio: 2026,
    rubro: { es: 'Servicio técnico · PC y celulares', en: 'Tech service · PC & mobile' },
    texto: {
      es: 'La web de un servicio de optimización de computadoras y celulares: planes con precios para PC, Android y iPhone, consultas directas por WhatsApp y una identidad gamer bien marcada.',
      en: 'The website of a PC and phone optimization service: priced plans for PC, Android and iPhone, direct inquiries via WhatsApp and a strong gamer identity.',
    },
    destacados: [
      { es: 'Español, inglés y portugués', en: 'Spanish, English and Portuguese' },
      { es: 'Consultas por WhatsApp', en: 'WhatsApp inquiries' },
      { es: 'Visitas en vivo', en: 'Live visitor count' },
      { es: 'Soundtrack propio', en: 'Its own soundtrack' },
    ],
    stack: [], // completar con las tecnologías que usaron
    capturas: { pc: '/trabajos/leozadaa-pc.jpg', movil: '/trabajos/leozadaa-movil.jpg' },
    x: 74, y: 24,
  },
  {
    nombre: 'MiTienda',
    url: 'https://lively-gaufre-c5adea.netlify.app',
    dominio: 'lively-gaufre-c5adea.netlify.app',
    anio: 2026,
    rubro: { es: 'Tienda online · e-commerce', en: 'Online store · e-commerce' },
    texto: {
      es: 'Una tienda online completa: buscador, categorías, ofertas con descuento, precios en cuotas sin interés, carrito, cuentas de usuario y seguimiento de compras.',
      en: 'A complete online store: search, categories, discounted deals, interest-free installment prices, shopping cart, user accounts and order tracking.',
    },
    destacados: [
      { es: 'Carrito y cuentas de usuario', en: 'Cart and user accounts' },
      { es: 'Ofertas y cuotas sin interés', en: 'Deals and interest-free installments' },
      { es: 'Seguimiento de pedidos', en: 'Order tracking' },
      { es: 'Consultas por WhatsApp', en: 'WhatsApp inquiries' },
    ],
    stack: [], // completar con las tecnologías que usaron
    capturas: { pc: '/trabajos/mitienda-pc.jpg', movil: '/trabajos/mitienda-movil.jpg' },
    x: 46, y: 15,
  },
]
