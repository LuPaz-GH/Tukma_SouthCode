import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import { useIdioma } from '../idioma.jsx'
import { config, linkWhatsapp } from '../config.js'
import { linkInterno } from '../router.js'

/* ---------- Botón flotante de WhatsApp ----------
   Aparece cuando config.whatsapp tiene un número.
   En modo desarrollo se muestra igual (con un aviso) para poder verlo. */
export function BotonWhatsapp() {
  const { t } = useIdioma()
  const sinNumero = !config.whatsapp
  if (sinNumero && !import.meta.env.DEV) return null

  return (
    <a
      className="tk-whatsapp"
      href={sinNumero ? '#contacto' : linkWhatsapp(t.contacto.whatsappMsg)}
      target={sinNumero ? undefined : '_blank'}
      rel="noopener noreferrer"
      aria-label={t.contacto.whatsapp}
      title={sinNumero ? 'Falta cargar el número en src/config.js (solo se ve en desarrollo)' : t.contacto.whatsapp}
    >
      <i className="bi bi-whatsapp" />
      <span className="tk-whatsapp-texto">{t.contacto.whatsapp}</span>
    </a>
  )
}

/* ---------- Intro de carga ----------
   Pantalla corta tipo "arranque de sistema". Solo la primera vez por sesión. */
export function Intro() {
  const { t } = useIdioma()
  const [visible, setVisible] = useState(() => {
    try { return !sessionStorage.getItem('tk-intro') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches }
    catch { return false }
  })
  const [lineas, setLineas] = useState(0)
  const [saliendo, setSaliendo] = useState(false)

  useEffect(() => {
    if (!visible) return
    try { sessionStorage.setItem('tk-intro', '1') } catch { /* nada */ }
    const timers = t.intro.map((_, i) => setTimeout(() => setLineas(i + 1), 180 + i * 260))
    timers.push(setTimeout(() => setSaliendo(true), 180 + t.intro.length * 260 + 250))
    timers.push(setTimeout(() => setVisible(false), 180 + t.intro.length * 260 + 950))
    return () => timers.forEach(clearTimeout)
  }, [visible]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!visible) return null
  return (
    <div className={`tk-intro${saliendo ? ' tk-saliendo' : ''}`} aria-hidden="true" onClick={() => setVisible(false)}>
      <div className="tk-intro-caja">
        <img src="/logo-icono.png" alt="" width="64" height="64" />
        <pre>
          {t.intro.slice(0, lineas).map((l, i) => (
            <span key={i} className={i === t.intro.length - 1 ? 'tk-ok' : undefined}>{l}{'\n'}</span>
          ))}
          <span className="tk-intro-cursor">_</span>
        </pre>
        <div className="tk-intro-barra"><span style={{ transform: `scaleX(${lineas / t.intro.length})` }} /></div>
      </div>
    </div>
  )
}

/* ---------- Página 404 ---------- */
export function NoEncontrada() {
  const { t } = useIdioma()
  useEffect(() => {
    document.title = `404 | Tukma South Code`
  }, [])
  return (
    <main className="tk-404">
      <Container className="text-center">
        <p className="tk-404-num" aria-hidden="true">4<span>0</span>4</p>
        <h1>{t.error404.titulo}</h1>
        <p className="tk-404-texto">{t.error404.texto}</p>
        <code className="tk-404-codigo">{`GET ${window.location.pathname} → 404 Not Found`}</code>
        <div>
          <a href="/" onClick={linkInterno('/')} className="btn btn-lg tk-btn mt-4">
            <i className="bi bi-house me-2" />{t.error404.volver}
          </a>
        </div>
      </Container>
    </main>
  )
}

/* ---------- Mensaje secreto en la consola del navegador ---------- */
let saludado = false
export function saludarEnConsola(texto) {
  if (saludado) return
  saludado = true
  console.log(
    '%c TUKMA_ %c{south code} ',
    'background:#3dff1f;color:#0a0a0f;font:700 18px monospace;padding:6px 4px',
    'background:#0a0d18;color:#b44dff;font:700 18px monospace;padding:6px 4px'
  )
  console.log(`%c${texto}`, 'color:#5ce1ff;font:14px monospace')
  console.log(`%c→ ${config.email}`, 'color:#3dff1f;font:14px monospace')
}
