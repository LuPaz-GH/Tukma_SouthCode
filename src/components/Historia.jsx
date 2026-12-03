import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useProgresoScroll } from '../hooks.js'
import { useIdioma } from '../idioma.jsx'

/*
  "Cuatro caminos": una línea de color por cada integrante.
  Empiezan separadas, se acercan en la facultad, corren juntas y
  terminan fundiéndose en una sola: Tukma. Se dibujan a medida que scrolleás.
*/
const CAMINOS = [
  { x: 30, xc: 105, color: 'var(--tk-lima)' },
  { x: 100, xc: 125, color: 'var(--tk-celeste)' },
  { x: 170, xc: 145, color: 'var(--tk-violeta)' },
  { x: 240, xc: 165, color: '#ffd166' },
]
const UNION = { x: 135, y: 500 }
const FIN_CAMINOS = 0.78 // parte del progreso en que las 4 líneas llegan a la unión

// Cada hito tiene una foto del grupo (títulos y textos en textos.js) (foco = qué parte de la foto mostrar al recortarla)
const HITOS = [
  { y: 200, foto: '/equipo/luciana/foto-15.jpg', foco: '50% 40%' },
  { y: 360, foto: '/equipo/luciana/foto-16.jpg', foco: '50% 18%' },
  { y: 500, foto: '/equipo/luciana/foto-30.jpg', foco: '50% 45%' },
]

// Pila de fotos tipo polaroid: la del hito actual queda arriba, las anteriores van quedando atrás
// Haciendo clic en una foto de atrás, pasa al frente (hasta que el scroll llegue a otro hito)
function PilaDeFotos({ hitoActual, hitos }) {
  const [elegida, setElegida] = useState(null)
  useEffect(() => setElegida(null), [hitoActual])
  const actual = elegida ?? hitoActual
  // Ya vistas: hasta el hito alcanzado. La de arriba es la elegida; las demás vistas van atrás.
  const vistas = HITOS.map((_, i) => i <= hitoActual)
  const atrasDe = (i) => (i < actual ? actual - i : i - actual)

  return (
    <div className="tk-pila" aria-hidden="true">
      {HITOS.map((h, i) => {
        const estado = !vistas[i] ? 'tk-espera' : i === actual ? 'tk-arriba' : 'tk-atras'
        return (
          <figure
            key={h.y}
            className={`tk-polaroid ${estado}`}
            style={{ '--i': i, '--atras': atrasDe(i), '--lado': i % 2 ? 1 : -1 }}
            onClick={estado === 'tk-atras' ? () => setElegida(i) : undefined}
          >
            <img src={h.foto} alt="" style={{ objectPosition: h.foco }} loading="lazy" />
            <figcaption><span>0{i + 1}</span> {hitos[i][0]}</figcaption>
          </figure>
        )
      })}
    </div>
  )
}

const trazo = ({ x, xc }) =>
  `M${x} 30 C${x} 120 ${xc} 110 ${xc} 200 L${xc} 400 C${xc} 460 ${UNION.x} 450 ${UNION.x} ${UNION.y}`

export default function Historia() {
  const { t } = useIdioma()
  const cajaRef = useRef(null)
  const caminosRef = useRef([])
  const cabezasRef = useRef([])
  const p = useProgresoScroll(cajaRef)
  const pCaminos = Math.min(1, p / FIN_CAMINOS)
  const pTronco = Math.max(0, Math.min(1, (p - FIN_CAMINOS) / (1 - FIN_CAMINOS)))

  // Un puntito brillante viaja en la punta de cada línea
  useLayoutEffect(() => {
    caminosRef.current.forEach((path, i) => {
      const cabeza = cabezasRef.current[i]
      if (!path || !cabeza) return
      const pt = path.getPointAtLength(path.getTotalLength() * pCaminos)
      cabeza.setAttribute('cx', pt.x)
      cabeza.setAttribute('cy', pt.y)
      cabeza.style.opacity = pCaminos > 0 && pCaminos < 1 ? 1 : 0
    })
  }, [pCaminos])

  const alcanzado = (y) => pCaminos >= (y - 30) / (UNION.y - 30) - 0.01
  // Último hito alcanzado (antes de llegar al primero, se muestra la primera foto)
  const hitoActual = Math.max(0, HITOS.reduce((acc, h, i) => (alcanzado(h.y) ? i : acc), -1))

  return (
    <section id="historia" className="py-6">
      <Container>
        <Row className="g-5 align-items-start">
          <Col lg={5} className="tk-historia-texto">
            <Capitulo num="02" titulo={t.historia.titulo} />
            <p className="tk-historia-bajada">{t.historia.texto}</p>
            <PilaDeFotos hitoActual={hitoActual}hitos={t.historia.hitos} />
            {/* Explica el dibujo de la derecha; cambia cuando las líneas terminan de unirse */}
            <p className="tk-historia-pista">
              {pTronco >= 1 ? (
                <><i className="bi bi-check2-circle" /> {t.historia.listo}</>
              ) : (
                <>
                  <span className="tk-pista-colores" aria-hidden="true">
                    {CAMINOS.map((c, i) => <i key={i} style={{ background: c.color }} />)}
                  </span>
                  {t.historia.pista}
                </>
              )}
            </p>
          </Col>
          <Col lg={7}>
            <div ref={cajaRef} className="tk-caminos">
              <svg viewBox="0 0 600 640" aria-hidden="true">
                {/* Guías punteadas en cada hito */}
                {HITOS.slice(0, 2).map((h) => (
                  <line key={h.y} x1="70" x2="290" y1={h.y} y2={h.y}
                    className={`tk-guia${alcanzado(h.y) ? ' tk-on' : ''}`} />
                ))}
                {CAMINOS.map((c, i) => (
                  <g key={i} style={{ '--c': c.color }}>
                    <path d={trazo(c)} className="tk-camino-fantasma" />
                    <path
                      ref={(el) => (caminosRef.current[i] = el)}
                      d={trazo(c)}
                      className="tk-camino"
                      pathLength="1"
                      style={{ strokeDashoffset: 1 - pCaminos }}
                    />
                    <circle cx={c.x} cy="30" r="7" className="tk-camino-inicio" />
                    <circle ref={(el) => (cabezasRef.current[i] = el)} r="5" className="tk-camino-cabeza" />
                  </g>
                ))}
                <path
                  d={`M${UNION.x} ${UNION.y} L${UNION.x} 625`}
                  className="tk-tronco"
                  pathLength="1"
                  style={{ strokeDashoffset: 1 - pTronco }}
                />
                <circle cx={UNION.x} cy={UNION.y} r="11" className={`tk-union${pCaminos >= 1 ? ' tk-on' : ''}`} />
              </svg>

              {HITOS.map((h, i) => (
                <div
                  key={h.y}
                  className={`tk-hito${alcanzado(h.y) ? ' tk-on' : ''}`}
                  style={{ top: `${(h.y / 640) * 100}%` }}
                >
                  <span className="tk-hito-num">0{i + 1}</span>
                  <h3>{t.historia.hitos[i][0]}</h3>
                  <p>{t.historia.hitos[i][1]}</p>
                  {/* En celular la foto va dentro de cada hito */}
                  <img className="tk-hito-foto" src={h.foto} alt="" style={{ objectPosition: h.foco }} loading="lazy" />
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
