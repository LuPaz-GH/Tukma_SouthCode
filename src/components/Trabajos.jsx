import { useRef, useState } from 'react'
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
  Arriba hay un buscador (nombre, rubro, descripción, tecnologías) y abajo un paginado.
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

// Para buscar sin importar mayúsculas ni tildes ("peluqueria" encuentra "Peluquería")
const normalizar = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const ambos = (v) => (v && typeof v === 'object' ? [v.es, v.en] : [v])
// Todo el texto de un trabajo, en los dos idiomas, para el buscador
const textoBuscable = (tb) => normalizar([
  tb.nombre, tb.dominio, ...ambos(tb.rubro), ...ambos(tb.texto),
  ...tb.destacados.flatMap(ambos), ...tb.stack,
].join(' '))

const POR_PAGINA = 1

export default function Trabajos() {
  const { t } = useIdioma()
  const w = t.trabajos
  const [busqueda, setBusqueda] = useState('')
  const [pag, setPag] = useState(0)
  const arribaRef = useRef(null)

  // Cada palabra buscada tiene que aparecer en el trabajo (en cualquier orden)
  const palabras = normalizar(busqueda).split(/\s+/).filter(Boolean)
  const encontrados = trabajos
    .map((tb, i) => ({ tb, i })) // i = posición original, para que el número no cambie al filtrar
    .filter(({ tb }) => palabras.every((p) => textoBuscable(tb).includes(p)))

  if (trabajos.length === 0) return null

  const total = Math.ceil(encontrados.length / POR_PAGINA)
  const actual = Math.min(pag, Math.max(total - 1, 0))
  const desde = actual * POR_PAGINA
  const visibles = encontrados.slice(desde, desde + POR_PAGINA)

  const buscar = (valor) => { setBusqueda(valor); setPag(0) }
  const ir = (nueva) => {
    if (nueva < 0 || nueva >= total || nueva === actual) return
    setPag(nueva)
    arribaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="trabajos" className="py-6" aria-labelledby="trabajos-titulo">
      <Container>
        <Capitulo id="trabajos-titulo" num="06" titulo={w.titulo} bajada={w.bajada} />

        <div ref={arribaRef} className="tk-buscador">
          <label className="tk-buscador-campo">
            <i className="bi bi-search" aria-hidden="true" />
            <span className="visually-hidden">{w.buscar}</span>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => buscar(e.target.value)}
              placeholder={w.buscar}
              autoComplete="off"
            />
            {busqueda && (
              <button type="button" onClick={() => buscar('')} aria-label={w.limpiar}>
                <i className="bi bi-x-lg" />
              </button>
            )}
          </label>
          <span className="tk-buscador-cuenta" aria-live="polite">
            {dos(encontrados.length)} {encontrados.length === 1 ? w.uno : w.varios}
          </span>
        </div>

        {encontrados.length === 0 ? (
          <div className="tk-buscador-vacio">
            <p>{w.sinResultados} <strong>«{busqueda.trim()}»</strong>.</p>
            <button type="button" onClick={() => buscar('')}>{w.verTodos}</button>
          </div>
        ) : (
          <>
            {/* key: al cambiar de página o de búsqueda, el trabajo entra con animación */}
            <div key={`${busqueda}-${actual}`} className="tk-vitrinas tk-pp-pagina">
              {visibles.map(({ tb, i }) => <Vitrina key={tb.nombre} tb={tb} i={i} />)}
            </div>

            {total > 1 && (
              <nav className="tk-paginador tk-trabajos-paginador" aria-label={w.titulo}>
                <span className="tk-paginador-info">
                  {POR_PAGINA > 1 ? w.varios : w.uno} {dos(desde + 1)}{POR_PAGINA > 1 && `–${dos(desde + visibles.length)}`} {w.de} {dos(encontrados.length)}
                </span>
                <div className="tk-paginador-botones">
                  <button type="button" onClick={() => ir(actual - 1)} disabled={actual === 0} aria-label={w.anterior}>
                    <i className="bi bi-arrow-left" />
                  </button>
                  {Array.from({ length: total }, (_, k) => (
                    <button
                      key={k}
                      type="button"
                      className={k === actual ? 'tk-on' : undefined}
                      onClick={() => ir(k)}
                      aria-label={`${w.pagina} ${k + 1}`}
                      aria-current={k === actual ? 'page' : undefined}
                    >
                      {dos(k + 1)}
                    </button>
                  ))}
                  <button type="button" onClick={() => ir(actual + 1)} disabled={actual === total - 1} aria-label={w.siguiente}>
                    <i className="bi bi-arrow-right" />
                  </button>
                </div>
                <span className="tk-paginador-barra" style={{ '--p': (actual + 1) / total }} aria-hidden="true" />
              </nav>
            )}
          </>
        )}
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
