import { useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import { useIdioma } from '../idioma.jsx'
import { linkInterno } from '../router.js'

// Caracteres que aparecen mientras la palabra nueva se "descifra"
const GLIFOS = '01{}[]<>/=+*#$&_;'

// Íconos que orbitan alrededor del logo
const SATELITES = ['bi-code-slash', 'bi-database', 'bi-phone', 'bi-cloud', 'bi-cpu', 'bi-terminal', 'bi-git', 'bi-braces']

// Íconos de los diferenciales (los textos están en textos.js)
const ICONOS_CHIPS = ['bi-chat-dots', 'bi-lightning-charge', 'bi-piggy-bank', 'bi-shield-check']

// Palabra final del título, estilo "git diff": la actual se tacha y la nueva aparece descifrándose.
// Devuelve las letras a mostrar (cada una sabe si ya está "descifrada") y si se está tachando.
function useDiff(palabras) {
  const [letras, setLetras] = useState(() => [...palabras[0]].map((c) => ({ c, ok: true })))
  const [tachando, setTachando] = useState(false)

  useEffect(() => {
    setLetras([...palabras[0]].map((c) => ({ c, ok: true }))) // al cambiar de idioma, arranca de nuevo
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let indice = 0
    const timers = []
    let intervalo

    const ciclo = () => {
      timers.push(setTimeout(() => setTachando(true), 2600))
      timers.push(setTimeout(() => {
        setTachando(false)
        indice = (indice + 1) % palabras.length
        const nueva = palabras[indice]
        const inicio = performance.now()
        const DURACION = 650
        intervalo = setInterval(() => {
          const progreso = (performance.now() - inicio) / DURACION
          setLetras([...nueva].map((c, i) => {
            const ok = c === ' ' || progreso > (i + 1) / nueva.length
            return { c: ok ? c : GLIFOS[Math.floor(Math.random() * GLIFOS.length)], ok }
          }))
          if (progreso >= 1) { clearInterval(intervalo); ciclo() }
        }, 40)
      }, 3200))
    }
    ciclo()
    return () => { timers.forEach(clearTimeout); clearInterval(intervalo) }
  }, [palabras])

  return { letras, tachando }
}

// Hora actual en Tucumán (se actualiza sola)
function useHoraTucuman() {
  const formato = () => new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Tucuman', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(new Date())
  const [hora, setHora] = useState(formato)
  useEffect(() => {
    const id = setInterval(() => setHora(formato()), 15000)
    return () => clearInterval(id)
  }, [])
  return hora
}

export default function Hero() {
  const { t } = useIdioma()
  const h = t.hero
  const { letras, tachando } = useDiff(h.palabras)
  const hora = useHoraTucuman()
  const escenaRef = useRef(null)

  // El logo se inclina en 3D siguiendo al mouse
  const alMover = (e) => {
    const el = escenaRef.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
    const y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
    el.style.setProperty('--ry', `${x * 30}deg`)
    el.style.setProperty('--rx', `${-y * 30}deg`)
  }
  const alSalir = () => {
    escenaRef.current?.style.setProperty('--ry', '0deg')
    escenaRef.current?.style.setProperty('--rx', '0deg')
  }

  return (
    <header id="inicio" className="tk-hero" onMouseMove={alMover} onMouseLeave={alSalir}>
      <Container className="text-center position-relative">
        <div ref={escenaRef} className="tk-escena tk-entrada" style={{ '--d': '0s' }}>
          <div className="tk-orbita" style={{ '--n': SATELITES.length }}>
            {SATELITES.map((icono, i) => (
              <span key={icono} className="tk-satelite" style={{ '--i': i }}>
                <i className={`bi ${icono}`} />
              </span>
            ))}
          </div>
          <div className="tk-orbita-2" />
          <div className="tk-logo-3d">
            <img src="/logo-web.png" alt={h.logo} className="tk-logo" width="360" height="360" />
          </div>
        </div>

        {/* Estado en vivo: hora real de Tucumán */}
        <p className="tk-estado tk-entrada" style={{ '--d': '.25s' }}>
          <span className="tk-punto" /> {h.estado}
          <span className="tk-estado-sep" />
          <i className="bi bi-geo-alt" /> Tucumán, <time>{hora}</time> {h.hs}
        </p>
        <h1 className="tk-titulo-hero text-white tk-entrada" style={{ '--d': '.4s' }}>
          {h.titulo1} <span className="text-lima tk-glow">{h.sur}</span>,<br />
          {h.titulo2}{' '}
          <span className={`tk-diff${tachando ? ' tk-tachado' : ''}`}>
            {letras.map((l, i) => (
              <span key={i} className={l.ok ? undefined : 'tk-glifo'}>{l.c}</span>
            ))}
          </span>
        </h1>
        <p className="lead tk-bajada mx-auto mt-4 mb-3 tk-entrada" style={{ '--d': '.55s' }}>
          {h.bajada[0]}<code className="tk-inline-code">{h.bajada[1]}</code>{h.bajada[2]}
        </p>
        <ul className="tk-chips list-unstyled d-flex flex-wrap justify-content-center gap-2 mb-4 tk-entrada" style={{ '--d': '.62s' }}>
          {h.chips.map((texto, i) => (
            <li key={i} className="tk-chip">
              <i className={`bi ${ICONOS_CHIPS[i]}`} /> {texto}
            </li>
          ))}
        </ul>
        <div className="d-flex flex-wrap gap-3 justify-content-center tk-entrada" style={{ '--d': '.7s' }}>
          <a href="/#servicios" onClick={linkInterno('/#servicios')} className="btn btn-lg tk-btn tk-brillo-btn">
            {h.verServicios} <i className="bi bi-arrow-right ms-1" />
          </a>
          <a href="/#contacto" onClick={linkInterno('/#contacto')} className="btn btn-lg tk-btn-outline">
            <i className="bi bi-chat-dots me-2" />{h.hablemos}
          </a>
        </div>
      </Container>

      <a href="/#nombre" onClick={linkInterno('/#nombre')} className="tk-scroll" aria-label={h.bajar}>
        <span />
      </a>
    </header>
  )
}
