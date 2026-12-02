/*
  BOT DE WHATSAPP DE TUKMA
  ------------------------
  Meta le avisa a esta función cada vez que alguien le escribe al WhatsApp de Tukma.
  Dirección (para configurar en Meta): https://<tu-sitio>/api/whatsapp-bot

  Qué hace:
  1. Si alguien escribe por primera vez (o después de 24 h sin hablar con el bot),
     le da la bienvenida y le muestra un menú: presupuesto, página web, tienda, sistema, app o hablar con una persona.
  2. Cuando elige una opción, le responde con lo que necesitamos saber y le avisa que alguien del equipo sigue la charla.
  3. Desde ahí el bot se queda callado 24 h para que hable el equipo (no interrumpe).
     Si la persona escribe "menu" o "menú", el bot vuelve a mostrar las opciones.
  4. Si está configurado TUKMA_AVISOS_A, le manda al equipo un aviso con la opción elegida.

  Los textos del bot están acá abajo, en TEXTOS. Editarlos a gusto.
*/
import { getStore } from '@netlify/blobs'
import { configurado, env, enviarLista, enviarPlantilla, enviarTexto, firmaValida } from '../lib/whatsapp.mjs'

const SILENCIO_HORAS = 24

const TEXTOS = {
  bienvenida:
    '¡Hola! 👋 Gracias por escribir a *Tukma South Code*.\n\n' +
    'Somos un equipo de programadores de Tucumán: hacemos páginas web, apps y software a medida.\n\n' +
    '¿En qué te podemos ayudar? Tocá *Ver opciones* 👇',
  pie: 'Software hecho en el Sur',
  boton: 'Ver opciones',
  tituloMenu: '¿Qué estás buscando?',
  opciones: [
    { id: 'presupuesto', title: 'Pedir presupuesto', description: 'Contanos tu idea y te armamos un presupuesto a medida' },
    { id: 'web', title: 'Página web', description: 'Sitio institucional, landing page o web para tu marca' },
    { id: 'tienda', title: 'Tienda online', description: 'Catálogo, carrito y panel para cargar tus productos' },
    { id: 'sistema', title: 'Sistema de gestión', description: 'Turnos, clientes, stock, ventas y reportes' },
    { id: 'app', title: 'App móvil', description: 'Aplicación para Android o iOS' },
    { id: 'persona', title: 'Hablar con alguien', description: 'Te atiende una persona del equipo' },
  ],
  respuestas: {
    presupuesto:
      '¡Genial! 🙌 Para armarte el presupuesto contanos:\n\n' +
      '1️⃣ ¿Qué querés hacer?\n2️⃣ ¿Para cuándo lo necesitás?\n3️⃣ ¿Tenés algún ejemplo o referencia que te guste?\n\n' +
      'Con eso, alguien del equipo te responde a la brevedad.',
    web:
      '¡Buenísimo! 🌐 Hacemos páginas institucionales, landing pages y webs a medida, que se ven bien en el celular.\n\n' +
      'Contanos: ¿de qué se trata tu proyecto o negocio? ¿Ya tenés logo, textos o un dominio?\n\n' +
      'Alguien del equipo te responde a la brevedad.',
    tienda:
      '¡Genial! 🛒 Armamos tiendas online con catálogo, carrito y un panel para que cargues tus productos.\n\n' +
      'Contanos: ¿qué vendés y más o menos cuántos productos tenés?\n\n' +
      'Alguien del equipo te responde a la brevedad.',
    sistema:
      '¡Perfecto! ⚙️ Hacemos sistemas de gestión a medida: turnos, clientes, stock, ventas, caja y reportes.\n\n' +
      'Contanos: ¿qué tipo de negocio tenés y qué te gustaría ordenar o automatizar?\n\n' +
      'Alguien del equipo te responde a la brevedad.',
    app:
      '¡Genial! 📱 Desarrollamos apps para Android e iOS.\n\n' +
      'Contanos: ¿qué te gustaría que haga la app y quiénes la van a usar?\n\n' +
      'Alguien del equipo te responde a la brevedad.',
    persona:
      '¡Listo! 🙋 Ya le avisamos al equipo: una persona te responde por acá a la brevedad.\n\n' +
      'Si querés, ya podés ir contándonos tu consulta.',
  },
}

const PALABRAS_MENU = ['menu', 'menú', 'inicio', 'opciones']

export default async (req) => {
  // 1) Verificación inicial que hace Meta al configurar el webhook
  if (req.method === 'GET') {
    const url = new URL(req.url)
    const ok = url.searchParams.get('hub.mode') === 'subscribe' &&
      url.searchParams.get('hub.verify_token') === env('WHATSAPP_VERIFY_TOKEN')
    return ok
      ? new Response(url.searchParams.get('hub.challenge'), { status: 200 })
      : new Response('Token de verificación incorrecto', { status: 403 })
  }
  if (req.method !== 'POST') return new Response('Método no permitido', { status: 405 })

  // 2) Mensaje entrante: comprobar que viene de Meta
  const crudo = await req.text()
  if (!firmaValida(crudo, req.headers.get('x-hub-signature-256'))) {
    return new Response('Firma inválida', { status: 401 })
  }
  if (!configurado()) return new Response('Bot sin configurar', { status: 200 })

  let datos
  try { datos = JSON.parse(crudo) } catch { return new Response('JSON inválido', { status: 400 }) }

  const valor = datos?.entry?.[0]?.changes?.[0]?.value
  const mensaje = valor?.messages?.[0]
  if (!mensaje) return new Response('ok', { status: 200 }) // estados de entrega, lecturas, etc.

  const de = mensaje.from
  const nombre = valor?.contacts?.[0]?.profile?.name || ''
  const memoria = getStore('whatsapp-bot')

  try {
    // Evitar responder dos veces el mismo mensaje (Meta a veces reintenta)
    if (await memoria.get(`msg:${mensaje.id}`)) return new Response('ok', { status: 200 })
    await memoria.set(`msg:${mensaje.id}`, '1')

    const estado = (await memoria.get(`chat:${de}`, { type: 'json' })) || {}
    const ahora = Date.now()

    // a) Eligió una opción del menú
    if (mensaje.type === 'interactive' && mensaje.interactive?.type === 'list_reply') {
      const id = mensaje.interactive.list_reply.id
      const respuesta = TEXTOS.respuestas[id]
      if (respuesta) {
        await enviarTexto(de, respuesta)
        await memoria.setJSON(`chat:${de}`, { ...estado, silencioHasta: ahora + SILENCIO_HORAS * 3600e3, opcion: id })
        await avisarAlEquipo(nombre, de, TEXTOS.opciones.find((o) => o.id === id)?.title || id)
      }
      return new Response('ok', { status: 200 })
    }

    // b) Escribió texto
    const texto = (mensaje.text?.body || '').trim().toLowerCase()
    const pideMenu = PALABRAS_MENU.includes(texto.normalize('NFD').replace(/[̀-ͯ]/g, ''))
    const enSilencio = estado.silencioHasta && estado.silencioHasta > ahora

    if (pideMenu || !enSilencio) {
      await enviarLista(de, {
        encabezado: 'Tukma South Code',
        cuerpo: nombre ? TEXTOS.bienvenida.replace('¡Hola!', `¡Hola, ${nombre.split(' ')[0]}!`) : TEXTOS.bienvenida,
        pie: TEXTOS.pie,
        boton: TEXTOS.boton,
        titulo: TEXTOS.tituloMenu,
        filas: TEXTOS.opciones,
      })
      // Mientras no elija, no volvemos a mandar el menú en cada mensaje (2 h)
      await memoria.setJSON(`chat:${de}`, { ...estado, silencioHasta: ahora + 2 * 3600e3 })
    }
    // Si está en silencio, el bot no contesta: está hablando con el equipo
  } catch (error) {
    console.error('Error en el bot de WhatsApp:', error)
  }
  // Siempre responder 200 a Meta (si no, reintenta el mismo aviso muchas veces)
  return new Response('ok', { status: 200 })
}

// Aviso al equipo (opcional): necesita la plantilla aprobada "aviso_equipo" con 3 variables
async function avisarAlEquipo(nombre, telefono, opcion) {
  const a = env('TUKMA_AVISOS_A')
  if (!a) return
  try {
    await enviarPlantilla(a, env('WHATSAPP_PLANTILLA_AVISO', 'aviso_equipo'), [nombre || 'Sin nombre', `+${telefono}`, `WhatsApp: ${opcion}`])
  } catch (error) {
    console.error('No se pudo avisar al equipo:', error)
  }
}

export const config = { path: '/api/whatsapp-bot' }
