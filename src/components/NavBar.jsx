import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { linkInterno, useRuta } from '../router.js'
import { useIdioma } from '../idioma.jsx'

/*
  Barra de navegación:
  - marca la sección en la que estás (con una rayita que se desliza)
  - barra de progreso de lectura en el borde de abajo
  - se esconde al bajar y vuelve al subir
  - botón "Hablemos" y cambio de idioma ES/EN
  - en celular, menú a pantalla completa
*/
export default function NavBar() {
  const { t, idioma, setIdioma } = useIdioma()
  const ruta = useRuta()
  const enHome = ruta.split('#')[0] === '/'
  const [activa, setActiva] = useState(null)
  const [oculta, setOculta] = useState(false)
  const [compacta, setCompacta] = useState(false)
  const [abierto, setAbierto] = useState(false)
  const listaRef = useRef(null)
  const rayitaRef = useRef(null)
  const progresoRef = useRef(null)

  // Scroll: progreso, ocultar/mostrar y sección activa
  useEffect(() => {
    let ultimoY = window.scrollY
    let frame = null
    const medir = () => {
      frame = null
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progresoRef.current) progresoRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
      setCompacta(y > 40)
      if (Math.abs(y - ultimoY) > 6) {
        setOculta(y > ultimoY && y > 240)
        ultimoY = y
      }
      if (enHome) {
        const linea = window.innerHeight * 0.35
        let actual = null
        for (const [id] of [...t.nav.links, ['contacto']]) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= linea) actual = id
        }
        setActiva(actual)
      } else {
        setActiva(null)
      }
    }
    const alScroll = () => { if (!frame) frame = requestAnimationFrame(medir) }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      cancelAnimationFrame(frame)
    }
  }, [enHome, t])

  // Mueve la rayita debajo del link activo
  useLayoutEffect(() => {
    const rayita = rayitaRef.current
    const lista = listaRef.current
    if (!rayita || !lista) return
    const ubicar = () => {
      const link = activa && lista.querySelector(`[data-id="${activa}"]`)
      if (!link) { rayita.style.opacity = 0; return }
      rayita.style.opacity = 1
      rayita.style.width = `${link.offsetWidth}px`
      rayita.style.transform = `translateX(${link.offsetLeft}px)`
    }
    ubicar()
    window.addEventListener('resize', ubicar)
    return () => window.removeEventListener('resize', ubicar)
  }, [activa, idioma])

  // Menú de celular: bloquea el scroll de atrás y se cierra con Esc
  useEffect(() => {
    if (!abierto) return
    document.body.style.overflow = 'hidden'
    const tecla = (e) => { if (e.key === 'Escape') setAbierto(false) }
    window.addEventListener('keydown', tecla)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', tecla) }
  }, [abierto])

  const ir = (url) => (e) => { setAbierto(false); linkInterno(url)(e) }
  const otroIdioma = idioma === 'es' ? 'en' : 'es'

  return (
    <>
      <header className={`tk-nav${oculta && !abierto ? ' tk-oculta' : ''}${compacta ? ' tk-compacta' : ''}`}>
        <div className="container tk-nav-fila">
          <a href="/" className="tk-nav-marca" onClick={ir('/')} aria-label={t.nav.inicio}>
            <img src="/logo-icono.png" alt="" width="34" height="34" />
            <span className="text-lima">TUKMA_</span> <span className="text-violeta">{'{south code}'}</span>
          </a>

          <nav className="tk-nav-links" aria-label="Principal">
            <ul ref={listaRef}>
              {t.nav.links.map(([id, label], i) => (
                <li key={id}>
                  <a
                    href={`/#${id}`}
                    data-id={id}
                    className={activa === id ? 'tk-on' : undefined}
                    onClick={ir(`/#${id}`)}
                    aria-current={activa === id ? 'true' : undefined}
                  >
                    <span className="tk-nav-num">0{i + 1}</span>{label}
                  </a>
                </li>
              ))}
              <li ref={rayitaRef} className="tk-nav-rayita" aria-hidden="true" />
            </ul>
          </nav>

          <div className="tk-nav-acciones">
            <button type="button" className="tk-nav-idioma" onClick={() => setIdioma(otroIdioma)} aria-label={t.nav.idioma}>
              <span className={idioma === 'es' ? 'tk-on' : undefined}>ES</span>
              <span className={idioma === 'en' ? 'tk-on' : undefined}>EN</span>
            </button>
            <a href="/#contacto" className={`tk-nav-cta${activa === 'contacto' ? ' tk-on' : ''}`} onClick={ir('/#contacto')}>
              {t.nav.cta} <i className="bi bi-arrow-right" />
            </a>
            <button
              type="button"
              className={`tk-nav-burger${abierto ? ' tk-abierto' : ''}`}
              onClick={() => setAbierto(!abierto)}
              aria-label={abierto ? t.nav.cerrar : t.nav.abrir}
              aria-expanded={abierto}
              aria-controls="tk-menu-movil"
            >
              <span /><span />
            </button>
          </div>
        </div>
        <span ref={progresoRef} className="tk-nav-progreso" style={{ transform: 'scaleX(0)' }} aria-hidden="true" />
      </header>

      {/* Menú de celular a pantalla completa */}
      <div id="tk-menu-movil" className={`tk-menu-movil${abierto ? ' tk-abierto' : ''}`} aria-hidden={!abierto}>
        <ul>
          {[...t.nav.links, ['contacto', t.ruta.contacto]].map(([id, label], i) => (
            <li key={id} style={{ '--i': i }}>
              <a href={`/#${id}`} onClick={ir(`/#${id}`)} tabIndex={abierto ? 0 : -1} className={activa === id ? 'tk-on' : undefined}>
                <span>0{i + 1}</span>{label}
              </a>
            </li>
          ))}
        </ul>
        <p className="tk-menu-pie">26°49′S · 65°13′O · Tucumán</p>
      </div>
    </>
  )
}
