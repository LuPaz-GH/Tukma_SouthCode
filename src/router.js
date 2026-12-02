import { useEffect, useState } from 'react'

/*
  Navegación mínima entre páginas sin recargar (sin librerías).
  La home es "/" y cada perfil vive en "/equipo/<slug>".
*/
export function navegar(url) {
  window.history.pushState({}, '', url)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

// Para usar en onClick de un <a>: respeta ctrl/cmd+click (abrir en otra pestaña)
export const linkInterno = (url) => (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  const [ruta, ancla] = url.split('#')
  if ((ruta || '/') === window.location.pathname) {
    // Misma página: desplazarse directo (aunque la dirección no cambie, ej.: tocar el logo estando arriba,
    // o tocar dos veces el mismo link del menú)
    const el = ancla && document.getElementById(ancla)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, '', url)
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
    return
  }
  navegar(url)
}

// Devuelve "ruta#ancla" (ej.: "/#equipo" o "/equipo/luciana")
const actual = () => window.location.pathname + window.location.hash

export function useRuta() {
  const [ruta, setRuta] = useState(actual)
  useEffect(() => {
    const alCambiar = () => setRuta(actual())
    window.addEventListener('popstate', alCambiar)
    return () => window.removeEventListener('popstate', alCambiar)
  }, [])
  return ruta
}
