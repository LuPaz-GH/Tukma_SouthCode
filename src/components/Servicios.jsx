import { useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useIdioma } from '../idioma.jsx'

// Ilustración de cada servicio (los títulos y textos están en textos.js)
const MAQUETAS = ["web", "app", "panel", "ux"]

// Mini ilustraciones que aparecen siguiendo al mouse (hechas solo con CSS)
function Maqueta({ tipo, activa }) {
  const clase = `tk-mq tk-mq-${tipo}${activa ? ' tk-on' : ''}`
  if (tipo === 'web') return (
    <div className={clase}>
      <div className="tk-mq-barra"><i /><i /><i /><span /></div>
      <div className="tk-mq-hero"><b /><b /><em /></div>
      <div className="tk-mq-fila"><span /><span /><span /></div>
    </div>
  )
  if (tipo === 'app') return (
    <div className={clase}>
      <div className="tk-mq-tel">
        <span className="tk-mq-notch" />
        <span className="tk-mq-tarjeta" />
        <span className="tk-mq-linea" /><span className="tk-mq-linea corta" />
        <span className="tk-mq-boton" />
      </div>
      <div className="tk-mq-tel tk-mq-tel-2">
        <span className="tk-mq-notch" />
        <span className="tk-mq-circulo" />
        <span className="tk-mq-linea" /><span className="tk-mq-linea corta" />
      </div>
    </div>
  )
  if (tipo === 'panel') return (
    <div className={clase}>
      <div className="tk-mq-lado"><span /><span /><span /><span /></div>
      <div className="tk-mq-graf">
        {[45, 70, 52, 88, 64, 95].map((h, i) => <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }} />)}
      </div>
    </div>
  )
  return (
    <div className={clase}>
      <div className="tk-mq-sw">{['#3dff1f', '#5ce1ff', '#b44dff', '#ffd166', '#e6ecf7'].map((c) => <span key={c} style={{ background: c }} />)}</div>
      <div className="tk-mq-wire"><span /><span /><span /></div>
      <div className="tk-mq-cursor"><i className="bi bi-cursor-fill" /></div>
    </div>
  )
}

export default function Servicios() {
  const { t } = useIdioma()
  const servicios = t.servicios.items
  const [activo, setActivo] = useState(null)
  const previaRef = useRef(null)

  // La vista previa sigue al mouse con un poco de inercia (y se inclina al moverse).
  // La posición del mouse se guarda siempre; la animación solo corre mientras hay un servicio activo.
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 })
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const mover = (e) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY }
    window.addEventListener('mousemove', mover, { passive: true })
    return () => window.removeEventListener('mousemove', mover)
  }, [])
  useEffect(() => {
    if (activo === null || !window.matchMedia('(hover: hover)').matches) return
    const p = pos.current
    if (p.x === 0 && p.y === 0) { p.x = p.tx; p.y = p.ty }
    let frame
    const loop = () => {
      p.x += (p.tx - p.x) * 0.14
      p.y += (p.ty - p.y) * 0.14
      const giro = Math.max(-12, Math.min(12, (p.tx - p.x) * 0.06))
      const el = previaRef.current
      if (el) {
        el.style.transform = `translate(${p.x}px, ${p.y}px)`
        el.style.setProperty('--giro', `${giro}deg`)
      }
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [activo !== null]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="servicios" className="py-6">
      <Container>
        <Capitulo num="03" titulo={t.servicios.titulo} bajada={t.servicios.bajada} />
        <ul className={`tk-servs list-unstyled${activo !== null ? ' tk-hay' : ''}`} onMouseLeave={() => setActivo(null)}>
          {servicios.map(([titulo, texto], i) => (
            <li
              key={MAQUETAS[i]}
              className={`tk-serv${activo === i ? ' tk-on' : ''}`}
              onMouseEnter={() => setActivo(i)}
            >
              <span className="tk-serv-num">0{i + 1}</span>
              <h3 className="tk-serv-titulo">{titulo}</h3>
              <p className="tk-serv-desc">{texto}</p>
              <i className="bi bi-arrow-up-right tk-serv-flecha" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </Container>

      <div ref={previaRef} className={`tk-previa${activo !== null ? ' tk-on' : ''}`} aria-hidden="true">
        <div className="tk-previa-cuerpo">
          {MAQUETAS.map((tipo, i) => <Maqueta key={tipo} tipo={tipo} activa={activo === i} />)}
        </div>
      </div>
    </section>
  )
}
