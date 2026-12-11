import { useEffect, useState } from 'react'
import { useIdioma } from '../idioma.jsx'

/*
  Navegación lateral con forma de constelación: cada sección es una estrella.
  A medida que bajás, la línea verde avanza y se encienden las estrellas recorridas.
  (Solo en pantallas anchas; en celular está el menú de arriba.)
*/
const XS = [18, 38, 12, 34, 16, 40, 24, 36, 20] // zigzag de la constelación
const PASO = 46

export default function RutaEstelar() {
  const { t } = useIdioma()
  // Paradas: inicio + secciones del menú + contacto (los nombres salen de textos.js)
  const PARADAS = [["inicio", t.ruta.inicio], ...t.nav.links, ["contacto", t.ruta.contacto]]
  const [actual, setActual] = useState(0)

  useEffect(() => {
    let frame = null
    const medir = () => {
      frame = null
      const linea = window.innerHeight * 0.4
      let idx = 0
      PARADAS.forEach(([id], i) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= linea) idx = i
      })
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = PARADAS.length - 1
      setActual(idx)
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
  }, [PARADAS.length])

  const puntos = XS.slice(0, PARADAS.length).map((x, i) => `${x},${i * PASO + 12}`).join(' ')
  const alto = (PARADAS.length - 1) * PASO + 24

  return (
    <nav className="tk-ruta" aria-label={t.ruta.aria} style={{ height: alto }}>
      <svg width="56" height={alto} aria-hidden="true">
        <polyline points={puntos} className="tk-ruta-linea" />
        <polyline
          points={puntos}
          className="tk-ruta-progreso"
          pathLength="1"
          style={{ strokeDashoffset: 1 - actual / (PARADAS.length - 1) }}
        />
      </svg>
      {PARADAS.map(([id, label], i) => (
        <a
          key={id}
          href={`#${id}`}
          className={`tk-ruta-estrella${i < actual ? ' tk-pasada' : ''}${i === actual ? ' tk-actual' : ''}`}
          style={{ left: XS[i], top: i * PASO + 12 }}
          aria-current={i === actual ? 'true' : undefined}
        >
          <span className="tk-ruta-punto" />
          <span className="tk-ruta-label">{label}</span>
        </a>
      ))}
    </nav>
  )
}
