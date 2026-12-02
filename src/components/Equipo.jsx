import { useRef } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useVisible } from '../hooks.js'
import { equipo, REDES, iniciales, dos } from '../data/equipo.js'
import { linkInterno } from '../router.js'
import { useIdioma } from '../idioma.jsx'

// Los datos de cada integrante están en src/data/equipo.js

// Tarjeta de perfil: se inclina suave con el mouse, el borde se enciende
// con los colores de la marca y una línea de "escaneo" recorre la foto.
// Al hacer click se abre la página del integrante.
function Tarjeta({ p, i }) {
  const { t, tr } = useIdioma()
  const ref = useRef(null)
  const url = `/equipo/${p.slug}`

  const mover = (e) => {
    if (e.pointerType !== 'mouse') return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * 10}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`)
    el.style.setProperty('--hx', `${x * 100}%`)
    el.style.setProperty('--hy', `${y * 100}%`)
  }
  const salir = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <article ref={ref} className="tk-perfil" style={{ '--i': i }} onPointerMove={mover} onPointerLeave={salir}>
      {/* Link que cubre toda la tarjeta */}
      <a href={url} className="tk-perfil-link" onClick={linkInterno(url)} aria-label={`${t.equipo.verPerfilDe} ${p.nombre}`} />

      <div className="tk-perfil-foto">
        {p.foto
          ? <img src={p.foto} alt="" loading="lazy" />
          : <span className="tk-perfil-iniciales">{iniciales(p.nombre)}</span>}
        <span className="tk-perfil-escaneo" aria-hidden="true" />
        <span className="tk-perfil-num">#{dos(i + 1)}</span>
        <span className="tk-perfil-ver" aria-hidden="true">{t.equipo.verPerfil} <i className="bi bi-arrow-up-right" /></span>
      </div>

      <div className="tk-perfil-info">
        <h3 className="tk-perfil-nombre">{p.nombre}</h3>
        <p className="tk-perfil-rol"><span className="tk-perfil-punto" />{tr(p.rol)}</p>
        {p.titulo && <p className="tk-perfil-titulo">{tr(p.titulo)}</p>}
        {p.lema && <p className="tk-perfil-lema">{tr(p.lema)}</p>}

        <div className="tk-perfil-pie">
          <span>26°49′S · TUC</span>
          <span className="tk-perfil-redes">
            {REDES.filter(([k]) => p.links[k]).map(([k, icono, nombre]) => (
              <a key={k} href={p.links[k]} target="_blank" rel="noopener noreferrer" aria-label={`${nombre} de ${p.nombre}`}>
                <i className={`bi ${icono}`} />
              </a>
            ))}
          </span>
        </div>
      </div>
      <span className="tk-perfil-brillo" aria-hidden="true" />
    </article>
  )
}

export default function Equipo() {
  const { t } = useIdioma()
  const grillaRef = useRef(null)
  const visible = useVisible(grillaRef, { threshold: 0.15 })

  return (
    <section id="equipo" className="py-6">
      <Container>
        <Capitulo
          num="05"
          titulo={t.equipo.titulo}
          bajada={t.equipo.bajada}
        />
        <div ref={grillaRef} className={`tk-perfiles${visible ? ' tk-visible' : ''}`}>
          {equipo.map((p, i) => <Tarjeta key={p.slug} p={p} i={i} />)}
        </div>
      </Container>
    </section>
  )
}
