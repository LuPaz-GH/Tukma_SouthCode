import { useEffect, useMemo, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useIdioma } from '../idioma.jsx'

/*
  "Constelación Tukma": el stack dibujado como una carta celeste del cielo del sur.
  - Cada tecnología es una estrella (x, y en %: 0-100). "mag" = magnitud: menor = más brillante.
  - Las aristas unen tecnologías que trabajan juntas.
  - Al pasar el mouse (o tocar) una estrella, se iluminan sus conexiones y aparece su ficha.
  Editar a gusto: agregar una estrella es sumar un objeto y sus conexiones.
*/
const ESTRELLAS = [
  { id: 'UX/UI', icono: 'bi-vector-pen', x: 11, y: 22, mag: 1.5 },
  { id: 'React', icono: 'bi-filetype-jsx', x: 27, y: 37, mag: 0.6 },
  { id: 'Git', icono: 'bi-git', x: 43, y: 14, mag: 1.2 },
  { id: 'Bootstrap', icono: 'bi-bootstrap', x: 17, y: 70, mag: 2.0 },
  { id: 'JavaScript', icono: 'bi-filetype-js', x: 40, y: 58, mag: 0.9 },
  { id: 'Node.js', icono: 'bi-hexagon', x: 57, y: 38, mag: 0.8 },
  { id: 'SQL', icono: 'bi-database', x: 60, y: 78, mag: 1.3 },
  { id: 'APIs', icono: 'bi-plug', x: 75, y: 56, mag: 1.1 },
  { id: 'Android', icono: 'bi-android2', x: 87, y: 28, mag: 1.7 },
  { id: 'Python', icono: 'bi-filetype-py', x: 85, y: 82, mag: 1.6 },
]

const ARISTAS = [
  ['UX/UI', 'React'], ['React', 'JavaScript'], ['React', 'Bootstrap'], ['React', 'Git'],
  ['JavaScript', 'Node.js'], ['Git', 'Node.js'], ['Node.js', 'SQL'], ['Node.js', 'APIs'],
  ['APIs', 'Android'], ['SQL', 'Python'], ['APIs', 'Python'],
]

const porId = Object.fromEntries(ESTRELLAS.map((e, i) => [e.id, { ...e, n: i + 1 }]))
const vecinas = (id) => ARISTAS.filter((a) => a.includes(id)).map((a) => (a[0] === id ? a[1] : a[0]))
const catalogo = (n) => `TK-${String(n).padStart(2, '0')}`

// Estrellitas de relleno con posiciones fijas (pseudoaleatorias, siempre iguales)
const polvo = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 37.7 + 13) % 100,
  y: (i * 53.3 + 7) % 100,
  s: 1 + ((i * 7) % 3) * 0.6,
  d: (i % 9) * 0.5,
}))

export default function Tecnologias() {
  const { t } = useIdioma()
  const [activa, setActiva] = useState(null)
  const [tocada, setTocada] = useState(false) // cuando la persona interactúa, se apaga el recorrido automático
  const cartaRef = useRef(null)

  // Recorrido automático: al entrar en pantalla, va encendiendo estrellas para mostrar que es interactivo
  useEffect(() => {
    if (tocada || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let intervalo
    let i = 0
    const obs = new IntersectionObserver(([e]) => {
      clearInterval(intervalo)
      if (!e.isIntersecting) return
      const paso = () => { setActiva(ESTRELLAS[i % ESTRELLAS.length].id); i++ }
      paso()
      intervalo = setInterval(paso, 2600)
    }, { threshold: 0.4 })
    obs.observe(cartaRef.current)
    return () => { obs.disconnect(); clearInterval(intervalo) }
  }, [tocada])

  const elegir = (id) => { setTocada(true); setActiva(id) }
  const cercanas = useMemo(() => (activa ? vecinas(activa) : []), [activa])
  const ficha = activa ? porId[activa] : null

  return (
    <section id="stack" className="py-6" aria-labelledby="stack-titulo">
      <Container>
        <Capitulo
          id="stack-titulo"
          num="04"
          titulo={t.stack.titulo}
          bajada={t.stack.bajada}
        />
        <div ref={cartaRef} className={`tk-carta${activa ? ' tk-hay-activa' : ''}`}>
              {/* Rótulos de carta celeste */}
              <span className="tk-carta-rotulo tk-r-ns">δ −26°49′</span>
              <span className="tk-carta-rotulo tk-r-ne">α 04h 20m</span>
              <span className="tk-carta-rotulo tk-r-so">CONSTELLATIO TUKMA</span>
              <span className="tk-carta-rotulo tk-r-se">26°49′S · 65°13′O · Tucumán</span>

              {polvo.map((p, i) => (
                <span key={i} className="tk-polvo" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, animationDelay: `${p.d}s` }} />
              ))}

              {/* Líneas: retícula curva + conexiones entre estrellas */}
              <svg className="tk-carta-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                {[22, 50, 78].map((y) => (
                  <path key={y} className="tk-reticula" d={`M0 ${y + 6} Q50 ${y - 8} 100 ${y + 6}`} />
                ))}
                {[25, 50, 75].map((x) => (
                  <path key={x} className="tk-reticula" d={`M${x} 0 Q${x + (x - 50) * 0.15} 50 ${x} 100`} />
                ))}
                {ARISTAS.map(([a, b]) => {
                  const on = activa && (a === activa || b === activa)
                  return (
                    <line
                      key={a + b}
                      className={`tk-arista${on ? ' tk-on' : ''}`}
                      x1={porId[a].x} y1={porId[a].y} x2={porId[b].x} y2={porId[b].y}
                    />
                  )
                })}
              </svg>

              {ESTRELLAS.map((e) => {
                const n = porId[e.id].n
                const estado = e.id === activa ? ' tk-on' : cercanas.includes(e.id) ? ' tk-vecina' : ''
                const tam = 6 + (2.2 - e.mag) * 5 // más brillante = más grande
                return (
                  <button
                    key={e.id}
                    type="button"
                    className={`tk-estrella${estado}${e.x > 70 ? ' tk-izq' : ''}`}
                    style={{ left: `${e.x}%`, top: `${e.y}%`, '--t': `${tam}px`, '--d': `${n * 0.37}s` }}
                    onMouseEnter={() => elegir(e.id)}
                    onFocus={() => elegir(e.id)}
                    onClick={() => elegir(e.id)}
                    aria-pressed={e.id === activa}
                  >
                    <span className="tk-nucleo" />
                    <span className="tk-etiqueta">
                      <small>{catalogo(n)}</small>
                      {e.id}
                    </span>
                  </button>
                )
              })}

              {/* Cartelito flotante junto a la estrella elegida */}
              {ficha && (
                <div
                  key={ficha.id}
                  className="tk-globo"
                  style={{
                    left: `${ficha.x}%`,
                    top: `${ficha.y}%`,
                    '--gx': ficha.x > 60 ? 'calc(-100% - 22px)' : '22px',
                    '--gy': ficha.y > 55 ? 'calc(-100% - 10px)' : '10px',
                  }}
                  aria-live="polite"
                >
                  <div className="tk-globo-cab">
                    <span>{catalogo(ficha.n)}</span>
                    <span>mag {ficha.mag.toFixed(1)}</span>
                  </div>
                  <strong className="tk-globo-nombre"><i className={`bi ${ficha.icono}`} /> {ficha.id}</strong>
                  <p>{t.stack.estrellas[ficha.id]}</p>
                  <div className="tk-globo-conex">
                    {cercanas.map((v) => (
                      <button key={v} type="button" onClick={() => elegir(v)}>↔ {v}</button>
                    ))}
                  </div>
                </div>
              )}
        </div>
      </Container>
    </section>
  )
}
