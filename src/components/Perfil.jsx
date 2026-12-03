import { useCallback, useEffect, useRef, useState } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { equipo, REDES, iniciales, dos } from '../data/equipo.js'
import { linkInterno } from '../router.js'
import { useIdioma } from '../idioma.jsx'

// Visor de fotos a pantalla completa (Esc para cerrar, flechas para pasar)
function Visor({ fotos, indice, setIndice }) {
  const { t, tr } = useIdioma()
  const cerrar = useCallback(() => setIndice(null), [setIndice])
  const mover = useCallback((d) => setIndice((i) => (i + d + fotos.length) % fotos.length), [fotos.length, setIndice])

  useEffect(() => {
    const tecla = (e) => {
      if (e.key === 'Escape') cerrar()
      if (e.key === 'ArrowRight') mover(1)
      if (e.key === 'ArrowLeft') mover(-1)
    }
    window.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', tecla); document.body.style.overflow = '' }
  }, [cerrar, mover])

  const f = fotos[indice]
  return (
    <div className="tk-visor" role="dialog" aria-modal="true" aria-label={t.perfil.ampliar} onClick={cerrar}>
      <figure onClick={(e) => e.stopPropagation()}>
        <img src={f.src} alt={tr(f.texto || f.alt) || t.perfil.ampliar} />
        <figcaption>
          <span>{dos(indice + 1)} / {dos(fotos.length)}</span>
          {tr(f.texto)}
        </figcaption>
      </figure>
      <button type="button" className="tk-visor-btn tk-visor-prev" onClick={(e) => { e.stopPropagation(); mover(-1) }} aria-label={t.perfil.fotoAnt}><i className="bi bi-arrow-left" /></button>
      <button type="button" className="tk-visor-btn tk-visor-next" onClick={(e) => { e.stopPropagation(); mover(1) }} aria-label={t.perfil.fotoSig}><i className="bi bi-arrow-right" /></button>
      <button type="button" className="tk-visor-btn tk-visor-cerrar" onClick={cerrar} aria-label={t.perfil.cerrar}><i className="bi bi-x-lg" /></button>
    </div>
  )
}

/*
  Sección con páginas: muestra "porPagina" elementos y abajo un paginador
  (← 01 02 03 →). Al cambiar de página vuelve al título de la sección.
  children es una función: (elementosVisibles, índiceDelPrimero) => JSX
*/
function Paginado({ items, porPagina, titulo, num, nombreItems, children }) {
  const { t } = useIdioma()
  const [pag, setPag] = useState(0)
  const ref = useRef(null)
  const total = Math.ceil(items.length / porPagina)
  const desde = pag * porPagina
  const visibles = items.slice(desde, desde + porPagina)

  const ir = (nueva) => {
    if (nueva < 0 || nueva >= total || nueva === pag) return
    setPag(nueva)
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section ref={ref} className="tk-pp-seccion">
      <Capitulo num={num} titulo={titulo} />
      {/* key={pag}: al cambiar de página, el contenido vuelve a animarse */}
      <div key={pag} className="tk-pp-pagina">{children(visibles, desde)}</div>
      {total > 1 && (
        <nav className="tk-paginador" aria-label={titulo}>
          <span className="tk-paginador-info">
            {nombreItems} {dos(desde + 1)}–{dos(desde + visibles.length)} {t.perfil.de} {dos(items.length)}
          </span>
          <div className="tk-paginador-botones">
            <button type="button" onClick={() => ir(pag - 1)} disabled={pag === 0} aria-label={t.perfil.paginaAnt}>
              <i className="bi bi-arrow-left" />
            </button>
            {Array.from({ length: total }, (_, k) => (
              <button
                key={k}
                type="button"
                className={k === pag ? 'tk-on' : undefined}
                onClick={() => ir(k)}
                aria-label={`${t.perfil.pagina} ${k + 1}`}
                aria-current={k === pag ? 'page' : undefined}
              >
                {dos(k + 1)}
              </button>
            ))}
            <button type="button" onClick={() => ir(pag + 1)} disabled={pag === total - 1} aria-label={t.perfil.paginaSig}>
              <i className="bi bi-arrow-right" />
            </button>
          </div>
          {/* Barra de progreso de las páginas */}
          <span className="tk-paginador-barra" style={{ '--p': (pag + 1) / total }} aria-hidden="true" />
        </nav>
      )}
    </section>
  )
}

export default function Perfil({ slug }) {
  const { t, tr } = useIdioma()
  const i = equipo.findIndex((p) => p.slug === slug)
  const p = equipo[i]
  const [foto, setFoto] = useState(null)

  useEffect(() => {
    document.title = p ? `${p.nombre} | Tukma South Code` : 'Tukma South Code'
    return () => { document.title = 'Tukma South Code' }
  }, [p])

  if (!p) {
    return (
      <main className="tk-perfil-pagina">
        <Container className="py-6 text-center">
          <h1 className="tk-pp-nombre">{t.perfil.noEncontrado}</h1>
          <a href="/#equipo" className="tk-pp-volver" onClick={linkInterno("/#equipo")}>← {t.perfil.volver}</a>
        </Container>
      </main>
    )
  }

  const siguiente = equipo[(i + 1) % equipo.length]
  const [nombre, ...apellido] = p.nombre.split(' ')
  const redes = REDES.filter(([k]) => p.links[k])
  let n = 0 // numeración de las secciones que sí se muestran
  const num = () => dos(++n)

  return (
    <main className="tk-perfil-pagina">
      <Container>
        <a href="/#equipo" className="tk-pp-volver tk-entrada" onClick={linkInterno('/#equipo')}>
          <i className="bi bi-arrow-left" /> {t.perfil.volver}
        </a>

        {/* Portada del perfil */}
        <header className="tk-pp-portada">
          <div className="tk-pp-foto tk-entrada" style={{ '--d': '.1s' }}>
            {p.foto ? <img src={p.foto} alt={`Foto de ${p.nombre}`} /> : <span>{iniciales(p.nombre)}</span>}
            <span className="tk-pp-foto-num">#{dos(i + 1)} / {dos(equipo.length)}</span>
          </div>
          <div className="tk-pp-intro">
            <p className="tk-pp-rol tk-entrada" style={{ '--d': '.2s' }}><span className="tk-perfil-punto" />{tr(p.rol)}</p>
            <h1 className="tk-pp-nombre tk-entrada" style={{ '--d': '.3s' }}>
              <span className="text-lima">{nombre}</span> {apellido.join(' ')}
            </h1>
            {p.titulo && <p className="tk-pp-titulo tk-entrada" style={{ '--d': '.4s' }}>{tr(p.titulo)}</p>}
            {p.lema && <blockquote className="tk-pp-lema tk-entrada" style={{ '--d': '.5s' }}>“{tr(p.lema)}”</blockquote>}
            {redes.length > 0 && (
              <div className="tk-pp-redes tk-entrada" style={{ '--d': '.6s' }}>
                {redes.map(([k, icono, label]) => (
                  <a key={k} href={p.links[k]} target="_blank" rel="noopener noreferrer">
                    <i className={`bi ${icono}`} /> {label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* Ficha de datos */}
        {p.datos.length > 0 && (
          <dl className="tk-pp-datos">
            {p.datos.map(([k, v]) => (
              <div key={tr(k)}><dt>{tr(k)}</dt><dd>{tr(v)}</dd></div>
            ))}
          </dl>
        )}

        <section className="tk-pp-seccion">
          <Capitulo num={num()} titulo={t.perfil.sobreMi} />
          {p.descripcion.length > 0 ? (
            <div className="tk-pp-texto">
              {p.descripcion.map((parrafo, j) => <p key={j}>{tr(parrafo)}</p>)}
            </div>
          ) : (
            <p className="tk-pp-pronto">
              <i className="bi bi-hourglass-split" /> {t.perfil.pronto(nombre)}
            </p>
          )}
        </section>

        {p.stack.length > 0 && (
          <section className="tk-pp-seccion">
            <Capitulo num={num()} titulo={t.perfil.stack} />
            <ul className="tk-pp-stack list-unstyled">
              {p.stack.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>
        )}

        {p.proyectos.length > 0 && (
          <Paginado key={`${p.slug}-proyectos`} items={p.proyectos} porPagina={3} titulo={t.perfil.proyectos} num={num()} nombreItems={t.perfil.proyectosItems}>
            {(visibles, desde) => (
            <ul className="tk-pp-proyectos list-unstyled">
              {visibles.map((pr, j) => {
                // Si el proyecto tiene link, la fila entera lo abre; si no, se muestra su etiqueta (ej.: "En producción")
                const contenido = (
                  <>
                    <span className="tk-pp-pr-num">{dos(desde + j + 1)}</span>
                    <span className="tk-pp-pr-cuerpo">
                      <strong>{tr(pr.nombre)}</strong>
                      <span className="tk-pp-pr-texto">{tr(pr.texto)}</span>
                      <span className="tk-pp-pr-stack">{pr.stack.join(' · ')}</span>
                    </span>
                    <span className="tk-pp-pr-dominio">
                      {pr.url ? <>{pr.dominio} <i className="bi bi-arrow-up-right" /></> : tr(pr.etiqueta)}
                    </span>
                  </>
                )
                return (
                  <li key={desde + j}>
                    {pr.url
                      ? <a href={pr.url} target="_blank" rel="noopener noreferrer">{contenido}</a>
                      : <div className="tk-pp-pr-fila">{contenido}</div>}
                  </li>
                )
              })}
            </ul>
            )}
          </Paginado>
        )}

        {p.galeria.length > 0 && (
          <Paginado key={`${p.slug}-galeria`} items={p.galeria} porPagina={6} titulo={t.perfil.galeria} num={num()} nombreItems={t.perfil.fotos}>
            {(visibles, desde) => (
              <div className="tk-pp-galeria">
                {visibles.map((f, j) => (
                  <button
                    key={f.src}
                    type="button"
                    className="tk-pp-g-item"
                    style={{ '--j': j }}
                    onClick={() => setFoto(desde + j)}
                    aria-label={`${t.perfil.ampliar} ${desde + j + 1}`}
                  >
                    <img src={f.src} alt={tr(f.texto || f.alt) || `${p.nombre} ${desde + j + 1}`} />
                    {f.texto && <span>{tr(f.texto)}</span>}
                  </button>
                ))}
              </div>
            )}
          </Paginado>
        )}

        {/* Pasar al siguiente integrante */}
        <a
          href={`/equipo/${siguiente.slug}`}
          className="tk-pp-siguiente"
          onClick={linkInterno(`/equipo/${siguiente.slug}`)}
        >
          <span>{t.perfil.siguiente}</span>
          <strong>{siguiente.nombre} <i className="bi bi-arrow-right" /></strong>
        </a>
      </Container>

      {foto !== null && <Visor fotos={p.galeria} indice={foto} setIndice={setFoto} />}
    </main>
  )
}
