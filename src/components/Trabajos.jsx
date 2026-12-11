import { useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useVisible, movimientoReducido } from '../hooks.js'
import { trabajos } from '../data/trabajos.js'
import { useIdioma } from '../idioma.jsx'

/*
  "Estrellas que encendimos": cada trabajo de Tukma es una estrella en el cielo.
  Al tocarla, su luz se expande y deja ver el sitio real (captura de compu o de celular),
  con su ficha abajo. La estrella punteada es "la próxima": lleva a contacto.
  Los trabajos se cargan en src/data/trabajos.js.
*/
const catalogo = (n) => `TK-T${String(n).padStart(2, '0')}`

// Estrellitas de relleno (posiciones fijas, siempre iguales)
const polvo = Array.from({ length: 55 }, (_, i) => ({
  x: (i * 41.3 + 9) % 100,
  y: (i * 29.7 + 17) % 100,
  s: 1 + ((i * 5) % 3) * 0.6,
  d: (i % 7) * 0.6,
}))

// La "próxima estrella" va en un lugar libre del cielo
const PROXIMA = { x: 24, y: 30 }

export default function Trabajos() {
  const { t, tr } = useIdioma()
  const w = t.trabajos
  const cartaRef = useRef(null)
  const visible = useVisible(cartaRef, { threshold: 0.45 })
  const [activo, setActivo] = useState(null) // índice del trabajo encendido
  const [tocado, setTocado] = useState(false)

  // La primera vez que se ve la sección, la primera estrella se enciende sola
  useEffect(() => {
    if (!visible || tocado || trabajos.length === 0) return
    const espera = setTimeout(() => setActivo(0), movimientoReducido() ? 0 : 900)
    return () => clearTimeout(espera)
  }, [visible, tocado])

  if (trabajos.length === 0) return null

  const elegir = (i) => { setTocado(true); setActivo(i === activo ? null : i) }
  const cerrar = () => { setTocado(true); setActivo(null) }
  const actual = activo !== null ? trabajos[activo] : null

  return (
    <section id="trabajos" className="py-6" aria-labelledby="trabajos-titulo">
      <Container>
        <Capitulo id="trabajos-titulo" num="06" titulo={w.titulo} bajada={w.bajada} />

        <div
          ref={cartaRef}
          className={`tk-carta tk-novas${actual ? ' tk-encendida' : ''}`}
          onKeyDown={(e) => e.key === 'Escape' && cerrar()}
        >
          <span className="tk-carta-rotulo tk-r-ns">{w.rotulo}</span>
          <span className="tk-carta-rotulo tk-r-ne">{trabajos.length} / ∞</span>

          {polvo.map((p, i) => (
            <span key={i} className="tk-polvo" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, animationDelay: `${p.d}s` }} />
          ))}

          {/* Capturas: la luz de la estrella se abre en círculo desde su posición */}
          {trabajos.map((tb, i) => (
            <div
              key={tb.nombre}
              className={`tk-nova-vista${i === activo ? ' tk-on' : ''}`}
              style={{ '--x': `${tb.x}%`, '--y': `${tb.y}%` }}
              aria-hidden="true"
            >
              <picture>
                <source media="(max-width: 767.98px)" srcSet={tb.capturas.movil} />
                <img src={tb.capturas.pc} alt="" loading="lazy" />
              </picture>
            </div>
          ))}

          {/* Estrellas de los trabajos */}
          {trabajos.map((tb, i) => (
            <button
              key={tb.nombre}
              type="button"
              className={`tk-estrella tk-nova${i === activo ? ' tk-on' : ''}${tb.x > 70 ? ' tk-izq' : ''}`}
              style={{ left: `${tb.x}%`, top: `${tb.y}%`, '--t': '12px', '--d': `${i * 0.5}s` }}
              onClick={() => elegir(i)}
              aria-pressed={i === activo}
              aria-label={`${tb.nombre}: ${i === activo ? w.apagar : w.encender}`}
            >
              <span className="tk-nucleo" />
              <span className="tk-etiqueta" aria-hidden="true">
                <small>{catalogo(i + 1)} · {tb.anio}</small>
                {tb.nombre}
              </span>
            </button>
          ))}

          {/* La próxima estrella: todavía sin encender */}
          <a
            href="#contacto"
            className="tk-estrella tk-proxima"
            style={{ left: `${PROXIMA.x}%`, top: `${PROXIMA.y}%`, '--t': '10px' }}
          >
            <span className="tk-nucleo" />
            <span className="tk-etiqueta">
              <small>{catalogo(trabajos.length + 1)} · ?</small>
              {w.proxima}
            </span>
          </a>

          {!actual && <p className="tk-nova-pista" aria-hidden="true">{w.pista}</p>}

          {/* Ficha del trabajo encendido */}
          {actual && (
            <article key={actual.nombre} className="tk-nova-ficha" aria-live="polite">
              <div className="tk-nova-cab">
                <span>{catalogo(activo + 1)} · {tr(actual.rubro)}</span>
                <span className="tk-nova-vivo">{w.enLinea}</span>
              </div>
              <h3>{actual.nombre}</h3>
              <p>{tr(actual.texto)}</p>
              {actual.destacados.length > 0 && (
                <ul className="tk-nova-datos list-unstyled">
                  {actual.destacados.map((d) => <li key={tr(d)}>{tr(d)}</li>)}
                </ul>
              )}
              {actual.stack.length > 0 && (
                <p className="tk-nova-stack">{actual.stack.join(' · ')}</p>
              )}
              <div className="tk-nova-pie">
                <a href={actual.url} target="_blank" rel="noopener noreferrer" className="tk-nova-ver">
                  {w.visitar} {actual.dominio} <i className="bi bi-arrow-up-right" />
                </a>
                <button type="button" className="tk-nova-cerrar" onClick={cerrar}>
                  {w.volver}
                </button>
              </div>
            </article>
          )}
        </div>
      </Container>
    </section>
  )
}
