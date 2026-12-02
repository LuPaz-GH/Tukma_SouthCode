import { useRef } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useVisible } from '../hooks.js'
import { proyectosDelEquipo, dos } from '../data/equipo.js'
import { linkInterno } from '../router.js'
import { useIdioma } from '../idioma.jsx'

/*
  ⚠ POR AHORA NO SE USA: Tukma todavía no tiene proyectos propios como equipo.
  Cuando los tengan, volver a agregar <Proyectos /> en App.jsx y el link en textos.js (nav).

  Proyectos reales hechos por integrantes del equipo.
  Se arma solo con los proyectos cargados en src/data/equipo.js:
  cuando un integrante suma proyectos a su perfil, aparecen acá también.
  Cada proyecto dice quién lo hizo (link a su perfil).
*/
export default function Proyectos() {
  const { t, tr } = useIdioma()
  const ref = useRef(null)
  const visible = useVisible(ref, { threshold: 0.1 })

  if (proyectosDelEquipo.length === 0) return null

  return (
    <section id="proyectos" className="py-6">
      <Container>
        <Capitulo num="04" titulo={t.proyectos.titulo} bajada={t.proyectos.bajada} />
        <div ref={ref} className={`tk-obras${visible ? ' tk-visible' : ''}`}>
          {proyectosDelEquipo.map((pr, i) => (
            <article key={pr.nombre} className="tk-obra" style={{ '--i': i }}>
              {/* Ventanita de navegador con el dominio real */}
              <div className="tk-obra-barra" aria-hidden="true">
                <i /><i /><i />
                <span>{pr.dominio}</span>
              </div>
              <div className="tk-obra-cuerpo">
                <span className="tk-obra-num">{dos(i + 1)}</span>
                <h3>{pr.nombre}</h3>
                <p>{tr(pr.texto)}</p>
                <ul className="tk-obra-stack list-unstyled">
                  {pr.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="tk-obra-pie">
                  <a
                    href={`/equipo/${pr.autorSlug}`}
                    onClick={linkInterno(`/equipo/${pr.autorSlug}`)}
                    className="tk-obra-autor"
                  >
                    {t.proyectos.por} {pr.autor}
                  </a>
                  <a href={pr.url} target="_blank" rel="noopener noreferrer" className="tk-obra-ver">
                    {t.proyectos.ver} <i className="bi bi-arrow-up-right" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
