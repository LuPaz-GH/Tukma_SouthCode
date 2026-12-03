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
  // Datos tomados de su portfolio: https://jazmin-vittar-portfolio.netlify.app/
  {
    slug: 'jazmin',
    nombre: 'Jazmín Vittar',
    rol: { es: 'Desarrolladora Full Stack', en: 'Full Stack Developer' },
    titulo: { es: 'Téc. Univ. en Programación · UTN-FRT (en curso)', en: 'Associate Degree in Programming · UTN-FRT (in progress)' },
    lema: { es: 'Creo, desarrollo y transformo ideas a través de la tecnología.', en: 'I create, develop and transform ideas through technology.' },
    foto: '/equipo/jazmin.jpg',
    datos: [
      UBICACION,
      [{ es: 'Formación', en: 'Education' }, { es: 'Tecnicatura Universitaria en Programación (UTN-FRT) y Curso Fullstack (RollingCode School), en curso', en: 'Associate Degree in Programming (UTN-FRT) and Full Stack Course (RollingCode School), in progress' }],
      [{ es: 'Desde 2027', en: 'From 2027' }, { es: 'Licenciatura en Diseño Gráfico (UNSTA)', en: "Bachelor's in Graphic Design (UNSTA)" }],
      [{ es: 'Idiomas', en: 'Languages' }, { es: 'Español nativo · Inglés intermedio', en: 'Spanish (native) · English (intermediate)' }],
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/jazmin-vittar',
      github: 'https://github.com/jaz-vittar',
      web: 'https://jazmin-vittar-portfolio.netlify.app/',
    },
    descripcion: [
      {
        es: 'Soy desarrolladora Full Stack en formación. Me gusta crear proyectos que combinen funcionalidad y una identidad visual cuidada.',
        en: "I'm a Full Stack developer in training. I love building projects that combine functionality with a thoughtful visual identity.",
      },
      {
        es: 'Me interesa la tecnología por lo que permite hacer: transformar ideas en proyectos reales. Hoy me estoy formando en desarrollo de software en la UTN y en RollingCode, donde trabajo tanto en frontend como en backend.',
        en: "I'm drawn to technology for what it makes possible: turning ideas into real projects. I'm currently studying software development at UTN and RollingCode, where I work on both frontend and backend.",
      },
      {
        es: 'También me apasiona el diseño: los detalles, las composiciones y cómo la estética influye en la experiencia de una persona. Creo que una buena solución digital no solo tiene que funcionar, también tiene que comunicar. Por eso, en 2027 voy a sumar la Licenciatura en Diseño Gráfico.',
        en: "I'm also passionate about design: the details, the compositions and how aesthetics shape a person's experience. I believe a good digital solution doesn't just have to work — it also has to communicate. That's why in 2027 I'll begin a Bachelor's degree in Graphic Design.",
      },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express.js', 'MySQL', 'MongoDB', 'Bootstrap', 'Git', 'GitHub', 'Canva'],
    proyectos: [
      {
        nombre: 'Giorgini Panetteria',
        texto: { es: 'Aplicación web responsive para el depósito de una panadería real, hecha junto a una compañera, en reemplazo del registro en papel. Stock por lote con salida automática por FEFO, carga masiva desde Excel o CSV, alertas de stock bajo y vencimientos, y reportes en PDF y Excel.', en: 'Responsive web app for the warehouse of a real bakery, built with a classmate to replace paper records. Batch stock with automatic FEFO dispatch, bulk upload from Excel or CSV, low-stock and expiration alerts, and PDF and Excel reports.' },
        stack: ['MySQL', 'JavaScript', 'HTML', 'CSS'],
        etiqueta: { es: 'Cliente real', en: 'Real client' },
      },
      {
        nombre: 'Listengram',
        texto: { es: 'Red social para amantes de la música, hecha en equipo en RollingCode: puntuar canciones y álbumes, escribir reseñas, crear playlists y conectar con gente de gustos parecidos. Propuso la idea y desarrolló las páginas de perfil, configuración y error 404.', en: 'Social network for music lovers, built as a team at RollingCode: rate songs and albums, write reviews, create playlists and connect with people with similar taste. She proposed the idea and built the profile, settings and 404 pages.' },
        stack: ['HTML', 'CSS', 'Bootstrap'],
        url: 'https://listengram.netlify.app/', dominio: 'listengram.netlify.app',
      },
    ],
    // Fotos en /public/equipo/jazmin. Para cambiar un epígrafe, editar "texto".
    galeria: [
      { src: '/equipo/jazmin/foto-67.jpg', texto: '' },
      { src: '/equipo/jazmin/listengram.jpg', texto: { es: 'Listengram: red social para amantes de la música', en: 'Listengram: a social network for music lovers' } },
      { src: '/equipo/jazmin/foto-65.jpg', texto: { es: 'Noche de recital', en: 'Concert night' } },
      { src: '/equipo/jazmin/foto-66.jpg', texto: '' },
      { src: '/equipo/jazmin/giorgini.jpg', texto: { es: 'Giorgini Panetteria: sistema de stock', en: 'Giorgini Panetteria: stock system' } },
      { src: '/equipo/jazmin/foto-69.jpg', texto: '' },
      { src: '/equipo/jazmin/foto-68.jpg', texto: '' },
      { src: '/equipo/jazmin/foto-70.jpg', texto: '' },
    ],
  },
  // Datos tomados de su portfolio: https://majoandrada.netlify.app/
  {
    slug: 'majo',
    nombre: 'Majo Andrada',
    rol: { es: 'Desarrolladora Backend', en: 'Backend Developer' },
    titulo: { es: 'Téc. Univ. en Programación · UTN-FRT (proyecto final)', en: 'Associate Degree in Programming · UTN-FRT (final project)' },
    lema: { es: 'Hago sistemas que resuelven problemas reales.', en: 'I build systems that solve real problems.' },
    foto: '/equipo/majo.jpg',
    datos: [
      UBICACION,
      [{ es: 'Formación', en: 'Education' }, { es: 'Tecnicatura Universitaria en Programación (UTN-FRT), en etapa de proyecto final', en: 'Associate Degree in Programming (UTN-FRT), final project stage' }],
      [{ es: 'Otra formación', en: 'Also studied' }, { es: 'Licenciatura en Biotecnología (UNT), en pausa', en: 'Biotechnology degree (UNT), on hold' }],
      [{ es: 'Especialidad', en: 'Focus' }, { es: 'Backend: APIs, bases de datos y sistemas de gestión', en: 'Backend: APIs, databases and management systems' }],
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/majoandrada',
      github: 'https://github.com/MajoAndrada18',
      web: 'https://majoandrada.netlify.app/',
    },
    descripcion: [
      {
        es: 'Soy desarrolladora backend en Tucumán. Diseño y construyo sistemas de gestión y sitios web para negocios, pensados para que sean simples de usar todos los días.',
        en: "I'm a backend developer from Tucumán. I design and build management systems and websites for businesses, made to be simple to use every day.",
      },
      {
        es: 'Terminé de cursar la Tecnicatura Universitaria en Programación en la UTN Facultad Regional Tucumán, y hoy estoy desarrollando el sistema de stock de una panadería junto a un cliente real.',
        en: "I finished my coursework for the Associate Degree in Programming at UTN Tucumán, and I'm currently building the stock system for a bakery with a real client.",
      },
      {
        es: 'Me gusta entender cómo funciona cada negocio y convertir sus problemas del día a día en herramientas: control de stock, alertas, reportes. Trabajo por etapas: construyo una parte, la pruebo y recién ahí sigo con la próxima.',
        en: 'I like understanding how each business works and turning its everyday problems into tools: stock control, alerts, reports. I work in stages: I build one piece, test it, and only then move on to the next.',
      },
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'API REST', 'PDFKit'],
    proyectos: [
      {
        nombre: 'Giorgini Panetteria',
        texto: { es: 'Sistema de stock para una panadería, hecho con un cliente real. Backend completo: API con Node.js y Express, base de datos MySQL, vencimientos por lote (FIFO/FEFO), alertas de stock en Excel y PDF, y carga masiva desde Excel.', en: 'Stock system for a bakery, built with a real client. Full backend: Node.js and Express API, MySQL database, batch expiry tracking (FIFO/FEFO), stock alerts in Excel and PDF, and bulk upload from Excel.' },
        stack: ['Node.js', 'Express', 'MySQL', 'JavaScript'],
        etiqueta: { es: 'Cliente real · 2026 – hoy', en: 'Real client · 2026 – present' },
      },
      {
        nombre: { es: 'Sistema de gestión comercial', en: 'Retail management system' },
        texto: { es: 'Sistema de ventas y gestión para un comercio: clientes, ventas, productos, facturación, stock y cuenta corriente. Su parte: la API de clientes con cuenta corriente y el dashboard de inicio.', en: 'Sales and management system for a store: clients, sales, products, invoicing, stock and current accounts. Her part: the clients API with current accounts and the home dashboard.' },
        stack: ['Node.js', 'Express', 'API REST'],
        etiqueta: { es: 'Proyecto UTN · equipo de 3', en: 'UTN project · team of 3' },
      },
      {
        nombre: 'Obra al día',
        texto: { es: 'Sistema de gestión para un electricista independiente: agenda con confirmación por WhatsApp, historial de clientes, materiales, horas, fotos, presupuestos y recibos en PDF, y seguimiento de cobros.', en: 'Management system for a self-employed electrician: calendar with WhatsApp confirmation, client history, materials, hours, photos, PDF quotes and receipts, and payment tracking.' },
        stack: ['Node.js', 'Express', 'MySQL', 'PDFKit'],
        etiqueta: { es: 'Proyecto personal · usuario real', en: 'Personal project · real user' },
      },
    ],
    galeria: [
      { src: '/equipo/majo/obra-al-dia-mockup.jpg', texto: { es: 'Obra al día: inicio, agenda y ficha de cliente', en: 'Obra al día: home, calendar and client file' } },
      { src: '/equipo/majo/giorgini.jpg', texto: { es: 'Giorgini Panetteria: movimientos de stock', en: 'Giorgini Panetteria: stock movements' } },
      { src: '/equipo/majo/gestion-comercial.jpg', texto: { es: 'Sistema de gestión comercial: dashboard', en: 'Retail management system: dashboard' } },
    ],
  },
  // Datos tomados de su portfolio: https://iyofacus4.github.io/Portfolio/
  {
    slug: 'facundo',
    nombre: 'Facundo Diaz Vega',
    rol: { es: 'Desarrollador .NET & Multiplataforma', en: '.NET & Cross-platform Developer' },
    titulo: { es: 'Téc. Univ. en Programación · UTN-FRT', en: 'Associate Degree in Programming · UTN-FRT' },
    lema: { es: 'Software que resuelve problemas reales.', en: 'Software that solves real problems.' },
    foto: '/equipo/facundo.jpg',
    datos: [
      UBICACION,
      [{ es: 'Formación', en: 'Education' }, { es: 'Tecnicatura Universitaria en Programación (UTN-FRT), recibido', en: 'Associate Degree in Programming (UTN-FRT), graduated' }],
      [{ es: 'Especialidad', en: 'Focus' }, { es: 'Apps multiplataforma con C#, .NET MAUI y Blazor', en: 'Cross-platform apps with C#, .NET MAUI and Blazor' }],
      [{ es: 'También', en: 'Also' }, { es: 'Soporte IT: armado y optimización de PC', en: 'IT support: PC building and optimization' }],
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/facundo-d%C3%ADaz-vega-385606294/',
      github: 'https://github.com/iYoFacuS4',
      web: 'https://iyofacus4.github.io/Portfolio/',
    },
    descripcion: [
      {
        es: 'Soy desarrollador .NET y multiplataforma, recibido de la Tecnicatura Universitaria en Programación (UTN-FRT). Me especializo en aplicaciones multiplataforma con C#, .NET MAUI y Blazor.',
        en: "I'm a .NET and cross-platform developer, graduated from the Associate Degree in Programming (UTN-FRT). I specialize in cross-platform applications with C#, .NET MAUI and Blazor.",
      },
      {
        es: 'Me enfoco en arquitecturas offline-first y soluciones escalables con sincronización en la nube: sistemas que siguen funcionando aunque se corte internet.',
        en: 'I focus on offline-first architectures and scalable solutions with cloud sync: systems that keep working even when the internet goes down.',
      },
      {
        es: 'Además, tengo experiencia en soporte IT: diagnóstico, armado y optimización de PC, sistemas operativos y atención al cliente.',
        en: 'I also have IT support experience: diagnostics, PC building and optimization, operating systems and customer service.',
      },
    ],
    stack: ['C#', '.NET MAUI', 'Blazor', 'React', 'JavaScript', 'XAML', 'MVVM', 'SQLite', 'MySQL', 'Firebase Firestore', 'Git', 'GitHub'],
    proyectos: [
      {
        nombre: 'Howards Music House',
        texto: { es: 'Plataforma de gestión para gastronomía: ventas, stock, mesas y control de caja. Funciona sin conexión y sincroniza con la nube.', en: 'Management platform for a hospitality business: sales, stock, tables and cash control. Works offline and syncs with the cloud.' },
        stack: ['.NET MAUI', 'SQLite', 'Firebase', 'QuestPDF'],
        etiqueta: { es: 'En producción', en: 'In production' },
      },
      {
        nombre: { es: 'Gestión para gimnasio', en: 'Gym management' },
        texto: { es: 'Aplicación de escritorio para administrar socios y registros, con almacenamiento local y una operación diaria ágil.', en: 'Desktop application to manage members and records, with local storage and a fast day-to-day workflow.' },
        stack: ['C#', '.NET MAUI', 'SQLite'],
        etiqueta: { es: 'Multiplataforma', en: 'Cross-platform' },
      },
    ],
    // Capturas del sistema Howards (de su portfolio)
    galeria: [
      ['Ventas y carrito de compras', 'Sales and shopping cart'],
      ['Gestión del catálogo de productos', 'Product catalog management'],
      ['Administración del personal', 'Staff management'],
      ['Historial de ventas y filtros', 'Sales history and filters'],
      ['Gestión de jornadas', 'Shift management'],
      ['Cierre y resumen de jornada', 'Shift closing and summary'],
      ['Dashboard con métricas del negocio', 'Business metrics dashboard'],
      ['Balance de ventas por categoría', 'Sales balance by category'],
      ['Exportación de reportes', 'Report export'],
      ['Asignación de mesas', 'Table assignment'],
      ['Mapa visual de mesas', 'Visual table map'],
      ['Detalle de consumo por mesa', 'Consumption details per table'],
    ].map(([es, en], i) => ({ src: `/equipo/facundo/howards-${i + 1}.jpg`, texto: { es: `Howards: ${es}`, en: `Howards: ${en}` } })),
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
