import { useRef } from 'react'
import { useVisible } from '../hooks.js'

/*
  Encabezado de cada sección, como un "capítulo":
  número gigante calado que se llena de luz + título que sube palabra por palabra.
*/
export default function Capitulo({ num, titulo, bajada, id }) {
  const ref = useRef(null)
  const visible = useVisible(ref, { threshold: 0.3 })

  return (
    <header ref={ref} className={`tk-cap${visible ? ' tk-visible' : ''}`}>
      <span className="tk-cap-num" aria-hidden="true">{num}</span>
      <h2 className="tk-cap-titulo" id={id}>
        {titulo.split(' ').map((palabra, i) => (
          <span key={i}>
            <span className="tk-cap-mascara">
              <span style={{ transitionDelay: `${150 + i * 70}ms` }}>{palabra}</span>
            </span>{' '}
          </span>
        ))}
      </h2>
      {bajada && <p className="tk-cap-bajada">{bajada}</p>}
    </header>
  )
}
