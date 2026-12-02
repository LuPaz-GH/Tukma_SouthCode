/*
  Datos del equipo. Cada integrante tiene su página en /equipo/<slug>.
  - Los textos van en los dos idiomas: { es: '...', en: '...' }
    (si un texto se pone simple, entre comillas, se usa igual en los dos idiomas)
  - foto: imagen cuadrada en /public/equipo
  - links: los que queden vacíos no se muestran
  - descripcion: un párrafo por elemento
  - galeria: fotos en /public/equipo/<slug>/ (texto = epígrafe, opcional)
  - Las secciones vacías (stack, proyectos, galería) no se muestran.
*/
const ROL_A_DEFINIR = { es: 'Rol a definir', en: 'Role to be defined' }
const UBICACION = [{ es: 'Ubicación', en: 'Location' }, 'Tucumán, Argentina']

export const equipo = [
  {
    slug: 'luciana',
    nombre: 'Luciana Daniza Paz',
    rol: { es: 'Desarrolladora Web', en: 'Web Developer' },
    titulo: { es: 'Téc. Univ. en Programación · UTN-FRT', en: 'Associate Degree in Programming · UTN-FRT' },
    lema: { es: 'Si se puede imaginar, se puede programar.', en: 'If you can imagine it, you can code it.' },
    foto: '/equipo/luciana.jpg',
    datos: [
      UBICACION,
      [{ es: 'Formación', en: 'Education' }, { es: 'Tecnicatura Universitaria en Programación (UTN-FRT)', en: 'Associate Degree in Programming (UTN-FRT)' }],
      [{ es: 'Trabaja en', en: 'Works at' }, 'Fundación Mujeres en Red'],
      [{ es: 'Idiomas', en: 'Languages' }, { es: 'Inglés intermedio, con foco en lectura técnica', en: 'Intermediate English, focused on technical reading' }],
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/luciana-daniza-paz-67920a415',
      github: 'https://github.com/LuPaz-GH',
      web: 'https://lucianadanizapaz.com/',
    },
    descripcion: [
      {
        es: 'Soy programadora egresada de la UTN-FRT y hoy trabajo como desarrolladora web en la Fundación Mujeres en Red, donde creé los sitios de la fundación y de Syncra Studios.',
        en: "I'm a programmer graduated from UTN-FRT and I currently work as a web developer at Fundación Mujeres en Red, where I built the foundation's website and Syncra Studios' website.",
      },
      {
        es: 'Me apasiona transformar ideas en software real: desde sitios web modernos hasta sistemas de gestión y aplicaciones de escritorio.',
        en: 'I love turning ideas into real software: from modern websites to management systems and desktop applications.',
      },
      {
        es: 'Del lado del frontend, armo interfaces modernas, responsivas y animadas con React y Vite. Del lado del backend, desarrollo APIs REST con Node.js y Express, con autenticación y bases de datos relacionales y NoSQL, y aplicaciones de escritorio en C#.',
        en: 'On the frontend, I build modern, responsive and animated interfaces with React and Vite. On the backend, I develop REST APIs with Node.js and Express, with authentication and relational and NoSQL databases, plus desktop applications in C#.',
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Node.js', 'Express', 'C#', 'MySQL', 'MongoDB', 'Git', 'GitHub'],
    proyectos: [
      {
        nombre: 'Mujeres en Red',
        texto: { es: 'Sitio institucional de la fundación, programado desde cero en React, con una flor 3D animada y contenido cargado desde WordPress.', en: "The foundation's website, built from scratch in React, with an animated 3D flower and content managed in WordPress." },
        stack: ['React', 'Vite', 'Three.js', 'WordPress API'], url: 'https://mujeresenred.com.ar', dominio: 'mujeresenred.com.ar',
      },
      {
        nombre: 'Syncra Studios',
        texto: { es: 'Web del servicio de subtitulado inclusivo y accesibilidad de Mujeres en Red, con widget de accesibilidad.', en: "Website for Mujeres en Red's inclusive captioning and accessibility service, with an accessibility widget." },
        stack: ['React', 'Vite', 'CSS'], url: 'https://syncrastudios.com.ar', dominio: 'syncrastudios.com.ar',
      },
      {
        nombre: 'Malfi Veterinaria',
        texto: { es: 'Sistema integral para una veterinaria: clientes, turnos, historial clínico, petshop, caja y reportes.', en: 'All-in-one system for a veterinary clinic: clients, appointments, medical records, pet shop, cash register and reports.' },
        stack: ['React', 'Node.js', 'Express', 'MySQL', 'JWT'], url: 'https://malfi-veterinaria.netlify.app/login', dominio: 'malfi-veterinaria.netlify.app',
      },
      {
        nombre: 'Panificadora Cainzo',
        texto: { es: 'Sistema de gestión para una panadería: productos, ventas y estadísticas del negocio.', en: 'Management system for a bakery: products, sales and business statistics.' },
        stack: ['React', 'Node.js', 'Express', 'MySQL', 'Chart.js'], url: 'https://panaderiacainzo.netlify.app', dominio: 'panaderiacainzo.netlify.app',
      },
      {
        nombre: 'Margarita Clothes',
        texto: { es: 'Tienda online de ropa con catálogo público, carrito y panel de administración con roles.', en: 'Online clothing store with a public catalog, shopping cart and a role-based admin panel.' },
        stack: ['React', 'Node.js', 'Express', 'Prisma', 'MySQL', 'JWT'], url: 'https://margaritaclothes.netlify.app/login', dominio: 'margaritaclothes.netlify.app',
      },
    ],
    // Fotos en /public/equipo/luciana. Para cambiar un epígrafe, editar "texto".
    galeria: [
      { src: '/equipo/luciana/foto-24.jpg', texto: { es: 'El día que me recibí', en: 'The day I graduated' } },
      { src: '/equipo/luciana/foto-25.jpg', texto: { es: 'Con la profe Georgina, mi tutora del proyecto final', en: 'With Professor Georgina, my final project advisor' } },
      { src: '/equipo/luciana/foto-26.jpg', texto: { es: 'Con mi mamá', en: 'With my mom' } },
      { src: '/equipo/luciana/foto-30.jpg', texto: { es: 'Con Jazmín, Majo y Facu: Tukma', en: 'With Jazmín, Majo and Facu: Tukma' } },
      { src: '/equipo/luciana/foto-19.jpg', texto: { es: 'Soy programadora', en: "I'm a programmer" } },
      { src: '/equipo/luciana/foto-27.jpg', texto: { es: 'Con mi hermano', en: 'With my brother' } },
      { src: '/equipo/luciana/foto-17.jpg', texto: { es: 'Hola, mundo', en: 'Hello, world' } },
      { src: '/equipo/luciana/foto-23.jpg', texto: { es: 'Con Majo, compañera de Tukma', en: 'With Majo, my Tukma teammate' } },
      { src: '/equipo/luciana/foto-22.jpg', texto: { es: 'Con Jazmín, compañera de Tukma', en: 'With Jazmín, my Tukma teammate' } },
      { src: '/equipo/luciana/foto-33.jpg', texto: { es: 'Con Facu, compañero de Tukma', en: 'With Facu, my Tukma teammate' } },
      { src: '/equipo/luciana/foto-21.jpg', texto: { es: 'El festejo en la UTN', en: 'Celebrating at UTN' } },
      { src: '/equipo/luciana/foto-28.jpg', texto: { es: 'Con Facu y compañeros de la carrera', en: 'With Facu and classmates' } },
      { src: '/equipo/luciana/foto-16.jpg', texto: { es: 'Con el equipo, el día que se recibió Facu', en: 'With the team, the day Facu graduated' } },
      { src: '/equipo/luciana/foto-15.jpg', texto: { es: 'Los cuatro de Tukma', en: 'The four of Tukma' } },
      { src: '/equipo/luciana/foto-18.jpg', texto: { es: 'Programadora recibida', en: 'Officially a programmer' } },
      { src: '/equipo/luciana/foto-32.jpg', texto: { es: 'Con amigos y parte del equipo', en: 'With friends and part of the team' } },
      { src: '/equipo/luciana/foto-31.jpg', texto: { es: 'Siempre buscando la luz', en: 'Always looking for the light' } },
      { src: '/equipo/luciana/foto-20.jpg', texto: { es: 'Otra pasión: la Fórmula 1', en: 'Another passion: Formula 1' } },
      { src: '/equipo/luciana/foto-34.jpg', texto: { es: "console.log('feliz')", en: "console.log('happy')" } },
      { src: '/equipo/luciana/foto-35.jpg', texto: { es: 'Modo descanso: activado', en: 'Rest mode: on' } },
    ],
  },
  // Falta: apellido, rol, links, descripción, stack, proyectos y fotos de cada uno
  {
    slug: 'jazmin', nombre: 'Jazmín', rol: ROL_A_DEFINIR,
    titulo: '', lema: '', foto: '/equipo/jazmin.jpg', datos: [UBICACION],
    links: {}, descripcion: [], stack: [], proyectos: [], galeria: [],
  },
  {
    slug: 'majo', nombre: 'Majo', rol: ROL_A_DEFINIR,
    titulo: '', lema: '', foto: '/equipo/majo.jpg', datos: [UBICACION],
    links: {}, descripcion: [], stack: [], proyectos: [], galeria: [],
  },
  {
    slug: 'facundo', nombre: 'Facundo', rol: ROL_A_DEFINIR,
    titulo: '', lema: '', foto: '/equipo/facundo.jpg', datos: [UBICACION],
    links: {}, descripcion: [], stack: [], proyectos: [], galeria: [],
  },
]

export const REDES = [
  ['linkedin', 'bi-linkedin', 'LinkedIn'],
  ['github', 'bi-github', 'GitHub'],
  ['web', 'bi-globe2', 'Portfolio'],
]

// Todos los proyectos del equipo juntos, con quién lo hizo (para la sección de la home)
export const proyectosDelEquipo = equipo.flatMap((p) =>
  p.proyectos.map((pr) => ({ ...pr, autor: p.nombre.split(' ')[0], autorSlug: p.slug }))
)

export const iniciales = (n) => n.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()
export const dos = (n) => String(n).padStart(2, '0')
