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
