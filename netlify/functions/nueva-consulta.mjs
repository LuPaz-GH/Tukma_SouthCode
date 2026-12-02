/*
  CONSULTA DESDE EL FORMULARIO DE LA WEB → WHATSAPP
  -------------------------------------------------
  La web llama a esta función después de que el formulario se envió por email.
  Dirección: /api/nueva-consulta

  Qué hace:
  1. Le manda al CLIENTE, a su WhatsApp, la confirmación "¡Recibimos tu consulta!"
     (plantilla aprobada "confirmacion_consulta", con 1 variable: el nombre).
  2. Le manda al EQUIPO un aviso con nombre, teléfono y mensaje
     (plantilla "aviso_equipo", con 3 variables), si TUKMA_AVISOS_A está configurado.

  Protecciones contra abuso (cada mensaje con plantilla tiene un costo):
  - solo acepta pedidos que vengan desde la web de Tukma (SITIO_URL)
  - máximo 1 confirmación por número cada 24 h, y 5 consultas por hora en total desde la misma IP
*/
import { getStore } from '@netlify/blobs'
import { configurado, env, enviarPlantilla, normalizarTelefono } from '../lib/whatsapp.mjs'

const json = (datos, status = 200) =>
  new Response(JSON.stringify(datos), { status, headers: { 'Content-Type': 'application/json' } })

export default async (req, context) => {
  if (req.method !== 'POST') return json({ ok: false, error: 'Método no permitido' }, 405)
  if (!configurado()) return json({ ok: false, error: 'WhatsApp sin configurar' }, 200)

  // Solo desde la web de Tukma
  const sitio = env('SITIO_URL')
  const origen = req.headers.get('origin') || ''
  if (sitio && !origen.startsWith(sitio)) return json({ ok: false, error: 'Origen no permitido' }, 403)

  let datos
  try { datos = await req.json() } catch { return json({ ok: false, error: 'JSON inválido' }, 400) }
  const nombre = String(datos.nombre || '').trim().slice(0, 60)
  const mensaje = String(datos.mensaje || '').trim().slice(0, 700)
  const telefono = normalizarTelefono(datos.telefono)
  if (!nombre || !telefono) return json({ ok: false, error: 'Datos incompletos o teléfono inválido' }, 400)

  const memoria = getStore('whatsapp-consultas')
  const ahora = Date.now()

  // Límite por IP: 5 por hora
  const ip = context?.ip || req.headers.get('x-nf-client-connection-ip') || 'desconocida'
  const claveIp = `ip:${ip}:${Math.floor(ahora / 3600e3)}`
  const usos = Number((await memoria.get(claveIp)) || 0)
  if (usos >= 5) return json({ ok: false, error: 'Demasiadas consultas, probá más tarde' }, 429)
  await memoria.set(claveIp, String(usos + 1))

  const resultado = { ok: true, cliente: false, equipo: false }

  // 1) Confirmación al cliente (una vez cada 24 h por número)
  const ultima = Number((await memoria.get(`tel:${telefono}`)) || 0)
  if (ahora - ultima > 24 * 3600e3) {
    try {
      await enviarPlantilla(telefono, env('WHATSAPP_PLANTILLA_CONFIRMACION', 'confirmacion_consulta'), [nombre.split(' ')[0]])
      await memoria.set(`tel:${telefono}`, String(ahora))
      resultado.cliente = true
    } catch (error) {
      console.error('No se pudo confirmar al cliente:', error)
    }
  }

  // 2) Aviso al equipo
  const avisos = env('TUKMA_AVISOS_A')
  if (avisos) {
    try {
      await enviarPlantilla(avisos, env('WHATSAPP_PLANTILLA_AVISO', 'aviso_equipo'), [nombre, `+${telefono}`, `Web: ${mensaje || '(sin mensaje)'}`])
      resultado.equipo = true
    } catch (error) {
      console.error('No se pudo avisar al equipo:', error)
    }
  }

  return json(resultado)
}

export const config = { path: '/api/nueva-consulta' }
