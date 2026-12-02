import { createContext, useContext, useEffect, useState } from 'react'
import { textos } from './textos.js'

/*
  Idioma de la web (es / en).
  - Se recuerda en el navegador de cada visitante.
  - La primera vez, si el navegador está en inglés, arranca en inglés.
  Uso en un componente:  const { t, idioma, setIdioma, tr } = useIdioma()
*/
const IdiomaContexto = createContext(null)

const inicial = () => {
  try {
    const guardado = localStorage.getItem('tk-idioma')
    if (guardado === 'es' || guardado === 'en') return guardado
  } catch { /* sin almacenamiento: usar el del navegador */ }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es'
}

export function ProveedorIdioma({ children }) {
  const [idioma, setIdioma] = useState(inicial)

  useEffect(() => {
    document.documentElement.lang = idioma
    try { localStorage.setItem('tk-idioma', idioma) } catch { /* nada */ }
  }, [idioma])

  // tr: para datos que pueden venir como texto simple o como { es, en }
  const tr = (valor) => (valor && typeof valor === 'object' && !Array.isArray(valor) ? valor[idioma] ?? valor.es : valor)

  return (
    <IdiomaContexto.Provider value={{ idioma, setIdioma, t: textos[idioma], tr }}>
      {children}
    </IdiomaContexto.Provider>
  )
}

export const useIdioma = () => useContext(IdiomaContexto)
