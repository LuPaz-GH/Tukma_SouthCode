/*
  Ayudas para hablar con la API oficial de WhatsApp (WhatsApp Cloud API de Meta).
  Las claves NO van en el código: se cargan en Netlify → Site configuration → Environment variables.
  Ver AUTOMATIZACION-WHATSAPP.md para saber de dónde sale cada una.
*/
import crypto from 'node:crypto'

export const env = (nombre, porDefecto = '') => process.env[nombre] || porDefecto

const API = () => `https://graph.facebook.com/${env('WHATSAPP_API_VERSION', 'v22.0')}/${env('WHATSAPP_PHONE_ID')}/messages`

export const configurado = () => Boolean(env('WHATSAPP_TOKEN') && env('WHATSAPP_PHONE_ID'))

// Envía cualquier mensaje a la API y devuelve la respuesta (o tira error con el detalle)
export async function enviar(cuerpo) {
  const r = await fetch(API(), {
    method: 'POST',
    headers: { Authorization: `Bearer ${env('WHATSAPP_TOKEN')}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ messaging_product: 'whatsapp', ...cuerpo }),
  })
  const datos = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(`WhatsApp API ${r.status}: ${JSON.stringify(datos.error || datos)}`)
  return datos
}

export const enviarTexto = (to, texto) =>
  enviar({ to, type: 'text', text: { body: texto, preview_url: true } })

// Mensaje con plantilla aprobada por Meta (obligatorio para escribirle primero a alguien)
export const enviarPlantilla = (to, nombre, parametros = [], idioma = env('WHATSAPP_PLANTILLA_IDIOMA', 'es_AR')) =>
  enviar({
    to,
    type: 'template',
    template: {
      name: nombre,
      language: { code: idioma },
      components: parametros.length
        ? [{ type: 'body', parameters: parametros.map((p) => ({ type: 'text', text: String(p).slice(0, 900) })) }]
        : [],
    },
  })

// Menú desplegable (lista) de WhatsApp. filas: [{ id, title (máx 24), description (máx 72) }]
export const enviarLista = (to, { encabezado, cuerpo, pie, boton, titulo, filas }) =>
  enviar({
    to,
    type: 'interactive',
    interactive: {
      type: 'list',
      header: { type: 'text', text: encabezado },
      body: { text: cuerpo },
      footer: { text: pie },
      action: { button: boton, sections: [{ title: titulo, rows: filas }] },
    },
  })

// Comprueba que el aviso venga de verdad de Meta (firma con el App Secret)
export function firmaValida(cuerpoCrudo, firma) {
  const secreto = env('WHATSAPP_APP_SECRET')
  if (!secreto) return true // sin secreto configurado no se puede verificar (configurarlo en producción)
  if (!firma?.startsWith('sha256=')) return false
  const esperado = 'sha256=' + crypto.createHmac('sha256', secreto).update(cuerpoCrudo).digest('hex')
  const a = Buffer.from(esperado)
  const b = Buffer.from(firma)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

/*
  Normaliza un teléfono argentino al formato de WhatsApp (549 + característica + número).
  Acepta cosas como "381 555-1234", "0381 15 555 1234", "+54 9 381 5551234".
  Si el número ya trae otro código de país (+1, +34, etc.), lo deja como está.
*/
export function normalizarTelefono(texto) {
  const crudo = String(texto || '').trim()
  let d = crudo.replace(/\D/g, '')
  if (!d) return null
  if (crudo.startsWith('+') && !d.startsWith('54')) return d.length >= 8 ? d : null // otro país
  if (d.startsWith('54')) d = d.slice(2)
  if (d.startsWith('9')) d = d.slice(1)
  if (d.startsWith('0')) d = d.slice(1)
  // quitar el "15" de los celulares: característica de 2 a 4 dígitos + 15 + número
  for (const largo of [2, 3, 4]) {
    if (d.length === 12 && d.slice(largo, largo + 2) === '15') { d = d.slice(0, largo) + d.slice(largo + 2); break }
  }
  return d.length === 10 ? `549${d}` : null
}
