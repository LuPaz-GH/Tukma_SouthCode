import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useIdioma } from '../idioma.jsx'
import { config, linkWhatsapp } from '../config.js'

/*
  Preguntas frecuentes (los textos están en textos.js → faq).
  - Acordeón: se abre una pregunta a la vez.
  - Filtro por tema.
  - Agrega datos estructurados (FAQPage) para que Google pueda mostrar las preguntas en los resultados.
*/
export default function Faq() {
  const { t, idioma } = useIdioma()
  const f = t.faq
  const [tema, setTema] = useState('todas')
  const [abierta, setAbierta] = useState(0)

  const visibles = f.preguntas
    .map((p, i) => ({ ...p, i }))
    .filter((p) => tema === 'todas' || p.tema === tema)

  // Datos estructurados para buscadores
  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'tk-faq-schema'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: idioma,
      mainEntity: f.preguntas.map((p) => ({
        '@type': 'Question',
        name: p.q,
        acceptedAnswer: { '@type': 'Answer', text: p.a },
      })),
    })
    document.getElementById('tk-faq-schema')?.remove()
    document.head.appendChild(script)
    return () => script.remove()
  }, [f, idioma])

  return (
    <section id="faq" className="py-6">
      <Container>
        <Capitulo num="06" titulo={f.titulo} bajada={f.bajada} />

        <div className="tk-faq-temas" role="group" aria-label={f.filtrar}>
          {Object.entries(f.temas).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={tema === id ? 'tk-on' : undefined}
              aria-pressed={tema === id}
              onClick={() => { setTema(id); setAbierta(null) }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="tk-faq">
          {visibles.map((p) => {
            const abiertaEsta = abierta === p.i
            return (
              <div key={p.i} className={`tk-faq-item${abiertaEsta ? ' tk-on' : ''}`}>
                <h3 className="m-0">
                  <button
                    type="button"
                    className="tk-faq-pregunta"
                    aria-expanded={abiertaEsta}
                    aria-controls={`faq-${p.i}`}
                    id={`faq-btn-${p.i}`}
                    onClick={() => setAbierta(abiertaEsta ? null : p.i)}
                  >
                    <span className="tk-faq-num">{String(p.i + 1).padStart(2, '0')}</span>
                    <span className="tk-faq-texto">{p.q}</span>
                    <span className="tk-faq-icono" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-${p.i}`} role="region" aria-labelledby={`faq-btn-${p.i}`} className="tk-faq-respuesta">
                  <div><p>{p.a}</p></div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ¿No encontraste tu respuesta? */}
        <div className="tk-faq-cierre">
          <p>{f.noEncontraste}</p>
          <div className="d-flex flex-wrap gap-2">
            {config.whatsapp && (
              <a href={linkWhatsapp(t.contacto.whatsappMsg)} target="_blank" rel="noopener noreferrer" className="tk-faq-wa">
                <i className="bi bi-whatsapp" /> {f.preguntanos}
              </a>
            )}
            <a href="#contacto" className="tk-faq-form">
              <i className="bi bi-envelope" /> {f.formulario}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
