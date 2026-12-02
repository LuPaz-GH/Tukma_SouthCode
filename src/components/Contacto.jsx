import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Capitulo from './Capitulo.jsx'
import { useIdioma } from '../idioma.jsx'
import { config, linkWhatsapp } from '../config.js'

/*
  Formulario de contacto: el mensaje se envía directo desde la página al email de Tukma
  (config.email), usando FormSubmit (https://formsubmit.co, gratis y sin cuenta).
  No abre Outlook ni ningún otro programa.
*/
const destino = () => config.formsubmitId || config.email

export default function Contacto() {
  const { t } = useIdioma()
  const c = t.contacto
  const [estado, setEstado] = useState('listo') // listo | enviando | ok | activar | error
  const [enviado, setEnviado] = useState(null) // datos del último mensaje, para seguir por WhatsApp

  const enviar = async (e) => {
    e.preventDefault()
    const form = e.target
    const datos = Object.fromEntries(new FormData(form))
    if (datos._honey) return // trampa para robots: las personas no ven ese campo

    setEstado('enviando')
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${destino()}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          Nombre: datos.nombre,
          Email: datos.email,
          WhatsApp: datos.telefono,
          Mensaje: datos.mensaje,
          _replyto: datos.email,
          _subject: `${c.asunto}: ${datos.nombre}`,
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const respuesta = await r.json().catch(() => ({}))
      if (!r.ok || String(respuesta.success) !== 'true') throw new Error(respuesta.message || `HTTP ${r.status}`)
      setEstado('ok')
      setEnviado(datos)
      form.reset()

      // Automatización de WhatsApp: confirmación al cliente + aviso al equipo (si está activada).
      // No hace esperar a la persona: si falla, el email ya llegó igual.
      if (config.whatsappAutomatico) {
        fetch('/api/nueva-consulta', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre: datos.nombre, telefono: datos.telefono, mensaje: datos.mensaje }),
        }).catch((err) => console.warn('Aviso por WhatsApp no enviado:', err))
      }
    } catch (error) {
      console.warn('No se pudo enviar el formulario:', error)
      // FormSubmit todavía no activado: hay que tocar "Activate Form" en el mail que llegó a config.email
      setEstado(/activat/i.test(String(error.message)) ? 'activar' : 'error')
    }
  }

  return (
    <section id="contacto" className="py-6 tk-contacto text-white">
      <Container>
        <Capitulo num="07" titulo={c.titulo} />
        <Row className="g-5">
          <Col lg={5}>
            <p className="text-secondary mb-4">{c.texto}</p>
            <ul className="list-unstyled tk-datos">
              <li><i className="bi bi-geo-alt" /> {c.ubicacion}</li>
              {config.whatsapp && (
                <li>
                  <i className="bi bi-whatsapp" />{' '}
                  <a href={linkWhatsapp(c.whatsappMsg)} target="_blank" rel="noopener noreferrer">{config.whatsappVisible}</a>
                </li>
              )}
              <li><i className="bi bi-envelope" /> <a href={`mailto:${config.email}`}>{config.email}</a></li>
              {config.instagram && (
                <li>
                  <i className="bi bi-instagram" />{' '}
                  <a href={`https://instagram.com/${config.instagram}`} target="_blank" rel="noopener noreferrer">@{config.instagram}</a>
                </li>
              )}
            </ul>
          </Col>
          <Col lg={7}>
            <form onSubmit={enviar} className="tk-form">
              {/* Campo invisible para frenar robots de spam */}
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="tk-oculto" aria-hidden="true" />
              <Row className="g-3">
                <Col md={6}>
                  <label className="tk-campo">
                    <input className="form-control" name="nombre" required placeholder=" " autoComplete="name" />
                    <span>{c.nombre}</span>
                  </label>
                </Col>
                <Col md={6}>
                  <label className="tk-campo">
                    <input className="form-control" name="email" type="email" required placeholder=" " autoComplete="email" />
                    <span>{c.email}</span>
                  </label>
                </Col>
                <Col xs={12}>
                  <label className="tk-campo">
                    <input
                      className="form-control"
                      name="telefono"
                      type="tel"
                      required
                      placeholder=" "
                      autoComplete="tel"
                      inputMode="tel"
                      pattern="[0-9+\-\s\(\)]{8,20}"
                      title={c.telefonoAyuda}
                    />
                    <span><i className="bi bi-whatsapp" /> {c.telefono}</span>
                  </label>
                  <small className="tk-campo-ayuda">{c.telefonoAyuda}</small>
                </Col>
                <Col xs={12}>
                  <label className="tk-campo">
                    <textarea className="form-control" name="mensaje" rows={5} required placeholder=" " />
                    <span>{c.mensaje}</span>
                  </label>
                </Col>
                <Col xs={12} className="d-flex flex-wrap align-items-center gap-3">
                  <button type="submit" className="btn btn-lg tk-btn" disabled={estado === 'enviando'}>
                    {estado === 'enviando'
                      ? <><span className="tk-girando" aria-hidden="true" /> {c.enviando}</>
                      : <>{c.enviar} <i className="bi bi-send ms-1" /></>}
                  </button>
                  <div className={`tk-form-estado tk-${estado}`} role="status" aria-live="polite">
                    {estado === 'ok' && (
                      <>
                        <p className="mb-1"><i className="bi bi-check2-circle" /> {c.ok}</p>
                        {config.whatsapp && enviado && (
                          <a
                            className="tk-form-wa"
                            href={linkWhatsapp(`${c.whatsappMsg}\n\n${enviado.mensaje}\n— ${enviado.nombre}`)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <i className="bi bi-whatsapp" /> {c.seguirWa}
                          </a>
                        )}
                      </>
                    )}
                    {estado === 'activar' && (
                      <p className="mb-0">
                        <i className="bi bi-gear" /> {c.activar} <strong>{config.email}</strong>
                      </p>
                    )}
                    {estado === 'error' && (
                      <p className="mb-0">
                        <i className="bi bi-exclamation-triangle" /> {c.error}{' '}
                        <a href={`mailto:${config.email}`}>{config.email}</a>
                      </p>
                    )}
                  </div>
                </Col>
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
