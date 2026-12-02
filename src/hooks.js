import { useEffect, useState } from 'react'

export const movimientoReducido = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// true la primera vez que el elemento entra en pantalla (y queda en true)
export function useVisible(ref, { threshold = 0.25, rootMargin = '0px' } = {}) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold, rootMargin })
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref, threshold, rootMargin])
  return visible
}

// 0 → 1 según cuánto del elemento ya se recorrió scrolleando
export function useProgresoScroll(ref) {
  const [progreso, setProgreso] = useState(() => (movimientoReducido() ? 1 : 0))
  useEffect(() => {
    if (movimientoReducido()) return
    let frame = null
    const medir = () => {
      frame = null
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh * 0.8 - r.top) / (r.height * 0.85)
      setProgreso(Math.max(0, Math.min(1, p)))
    }
    const alScroll = () => { if (!frame) frame = requestAnimationFrame(medir) }
    medir()
    window.addEventListener('scroll', alScroll, { passive: true })
    window.addEventListener('resize', alScroll)
    return () => {
      window.removeEventListener('scroll', alScroll)
      window.removeEventListener('resize', alScroll)
      cancelAnimationFrame(frame)
    }
  }, [ref])
  return progreso
}
