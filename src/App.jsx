import { useEffect, useRef } from 'react'
import NavBar from './components/NavBar.jsx'
import Hero from './components/Hero.jsx'
import Nombre from './components/Nombre.jsx'
import Historia from './components/Historia.jsx'
import Servicios from './components/Servicios.jsx'
import Equipo from './components/Equipo.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import CieloSur from './components/CieloSur.jsx'
import Tecnologias from './components/Tecnologias.jsx'
import RutaEstelar from './components/RutaEstelar.jsx'
import Perfil from './components/Perfil.jsx'
import Faq from './components/Faq.jsx'
import Trabajos from './components/Trabajos.jsx'
import { BotonWhatsapp, Intro, NoEncontrada, saludarEnConsola } from './components/Extras.jsx'
import { useRuta } from './router.js'
import { useIdioma } from './idioma.jsx'

// Elementos que aparecen con animación al hacer scroll
// (los títulos de cada sección tienen su propia animación en Capitulo.jsx)
const SELECTOR_ANIMADOS = '#contacto form, .tk-datos li'

function useAparecerAlScroll(ruta) {
  useEffect(() => {
    const elementos = document.querySelectorAll(SELECTOR_ANIMADOS)
    elementos.forEach((el) => {
      el.classList.add('tk-reveal')
      // Escalonado: cada hermano entra un poquito después del anterior
      const hermanos = [...el.parentElement.parentElement.children]
      const indice = Math.max(0, hermanos.indexOf(el.parentElement))
      el.style.transitionDelay = `${Math.min(indice, 5) * 90}ms`
    })

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('tk-visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    elementos.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ruta])
}

// Al navegar: va a la sección del #ancla si hay una, o arriba de todo.
// Dentro de la misma página el desplazamiento es suave; al cambiar de página, instantáneo.
function useScrollAlNavegar(ruta, pagina) {
  const paginaAnterior = useRef(pagina)
  useEffect(() => {
    const mismaPagina = paginaAnterior.current === pagina
    paginaAnterior.current = pagina
    const behavior = mismaPagina ? 'smooth' : 'instant'
    const id = ruta.split('#')[1]
    const el = id && document.getElementById(id)
    if (el) el.scrollIntoView({ behavior })
    else if (!mismaPagina) window.scrollTo({ top: 0, behavior })
  }, [ruta, pagina])
}

export default function App() {
  const { t } = useIdioma()
  const ruta = useRuta()
  const pagina = ruta.split('#')[0]
  const perfil = pagina.match(/^\/equipo\/([^/]+)\/?$/)
  const esHome = pagina === '/' || pagina === '/index.html'
  useAparecerAlScroll(pagina)
  useScrollAlNavegar(ruta, pagina)

  // Título y descripción de la pestaña según el idioma (los perfiles ponen el suyo)
  useEffect(() => {
    if (!esHome) return
    document.title = t.meta.titulo
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.descripcion)
  }, [esHome, t])

  useEffect(() => saludarEnConsola(t.consola), []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className="tk-fondo" aria-hidden="true">
        <div className="tk-grilla" />
        <div className="tk-foco-mouse" id="tk-foco-mouse" />
        <CieloSur />
        <div className="tk-scanlines" />
      </div>
      <Intro />
      <NavBar />
      {perfil ? (
        <Perfil slug={decodeURIComponent(perfil[1])} />
      ) : esHome ? (
        <>
          <RutaEstelar />
          <main>
            <Hero />
            <Nombre />
            <Historia />
            <Servicios />
            <Tecnologias />
            <Equipo />
            <Trabajos />
            <Faq />
            <Contacto />
          </main>
        </>
      ) : (
        <NoEncontrada />
      )}
      <Footer />
      <BotonWhatsapp />
    </>
  )
}
