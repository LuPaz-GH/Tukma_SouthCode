import { useRef } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useVisible } from '../hooks.js'
import { trabajos } from '../data/trabajos.js'
import { useIdioma } from '../idioma.jsx'
import { dos } from '../data/equipo.js'

/*
  Trabajos de Tukma: cada sitio se muestra en una compu y un celular.
  Al pasar el mouse, la página entera se desplaza dentro de las pantallas
  (en celulares, sin mouse, se recorre sola). Los trabajos se alternan izquierda/derecha.
  Los datos y capturas se cargan en src/data/trabajos.js.
*/
function Vitrina({ tb, i }) {
  const { t, tr } = useIdioma()
  const w = t.trabajos
  const ref = useRef(null)
  const visible = useVisible(ref, { threshold: 0.25 })

  return (
    <article ref={ref} className={`tk-vitrina${i % 2 ? ' tk-par' : ''}${visible ? ' tk-visible' : ''}`}>
      <a
        href={tb.url}
        target="_blank"
        rel="noopener noreferrer"
        className="tk-equipos"
        aria-label={`${w.visitar} ${tb.nombre}`}
      >
        <div className="tk-compu">
          <div className="tk-compu-pantalla">
            <img src={tb.capturas.pc} alt="" loading="lazy" />
          </div>
          <div className="tk-compu-base" />
        </div>
        <div className="tk-cel">
          <div className="tk-cel-pantalla">
            <img src={tb.capturas.movil} alt="" loading="lazy" />
          </div>
        </div>
      </a>

      <div className="tk-vitrina-ficha">
        <span className="tk-vitrina-num" aria-hidden="true">{dos(i + 1)}</span>
        <p className="tk-vitrina-rubro">{tr(tb.rubro)} · {tb.anio}</p>
        <h3>{tb.nombre}</h3>
        <p className="tk-vitrina-texto">{tr(tb.texto)}</p>
        {tb.destacados.length > 0 && (
          <ul className="tk-vitrina-datos list-unstyled">
            {tb.destacados.map((d) => <li key={tr(d)}>{tr(d)}</li>)}
          </ul>
        )}
        {tb.stack.length > 0 && <p className="tk-vitrina-stack">{tb.stack.join(' · ')}</p>}
        <a href={tb.url} target="_blank" rel="noopener noreferrer" className="tk-vitrina-ver">
          {w.visitar} <span>{tb.dominio}</span> <i className="bi bi-arrow-up-right" />
        </a>
        <p className="tk-vitrina-pista" aria-hidden="true">{w.pista}</p>
      </div>
    </article>
  )
}

export default function Trabajos() {
  const { t } = useIdioma()
  const w = t.trabajos
  if (trabajos.length === 0) return null

  return (
    <section id="trabajos" className="py-6" aria-labelledby="trabajos-titulo">
      <Container>
        <Capitulo id="trabajos-titulo" num="06" titulo={w.titulo} bajada={w.bajada} />
        <div className="tk-vitrinas">
          {trabajos.map((tb, i) => <Vitrina key={tb.nombre} tb={tb} i={i} />)}
        </div>
        <a href="#contacto" className="tk-proximo">
          <span className="tk-proximo-num">{dos(trabajos.length + 1)}</span>
          <span>
            <strong>{w.proxima}</strong>
            <small>{w.proximaBajada}</small>
          </span>
          <i className="bi bi-arrow-right" />
        </a>
      </Container>
    </section>
  )
}
