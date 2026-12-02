import { useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useIdioma } from '../idioma.jsx'

// Cada palabra del nombre, con su color e ícono (los significados están en textos.js)
const partes = [
  { palabra: 'TUKMA', color: 'var(--tk-lima)', icono: 'bi-geo-alt-fill' },
  { palabra: 'SOUTH', color: 'var(--tk-celeste)', icono: 'bi-globe-americas' },
  { palabra: 'CODE', color: 'var(--tk-violeta)', icono: 'bi-code-slash' },
]

export default function Nombre() {
  const { t } = useIdioma()
  const [activa, setActiva] = useState(0)
  const filas = useRef([])

  // Al scrollear, se enciende la palabra que pasa por el centro de la pantalla
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => {
        if (e.isIntersecting) setActiva(Number(e.target.dataset.i))
      }),
      { rootMargin: '-45% 0px -45% 0px' }
    )
    filas.current.forEach((el) => el && obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="nombre" className="py-6">
      <Container>
        <Capitulo num="01" titulo={t.nombre.titulo} bajada={t.nombre.bajada} />
        <div className="tk-gigantes">
          {partes.map((p, i) => (
            <div
              key={p.palabra}
              ref={(el) => (filas.current[i] = el)}
              data-i={i}
              className={`tk-gigante${activa === i ? ' tk-on' : ''}`}
              style={{ '--c': p.color }}
              onMouseEnter={() => setActiva(i)}
            >
              <span className="tk-gigante-idx">0{i + 1}</span>
              <span className="tk-gigante-palabra" data-texto={p.palabra}>{p.palabra}</span>
              <div className="tk-gigante-def">
                <div>
                  <i className={`bi ${p.icono}`} />
                  <p>{t.nombre.partes[i]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
