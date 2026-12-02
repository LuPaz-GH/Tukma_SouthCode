import { useEffect, useRef } from 'react'

// Caracteres que "llueven" por la pantalla
const SIMBOLOS = '01{}[]<>/=;:()=>&&||!?+*#$TUKMA'.split('')
// Púrpuras y magentas eléctricos + verde del logo
const COLORES = ['#b44dff', '#c86bff', '#e04dff', '#ff4df0', '#9d4dff', '#3dff1f', '#3dff1f']
const TAM = 18 // tamaño de cada carácter en px
const FPS = 22

export default function LluviaCodigo() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let columnas = []
    let frame
    let ultimo = 0

    const ajustar = () => {
      // Resolución real de la pantalla para que los símbolos se vean nítidos
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cantidad = Math.ceil(window.innerWidth / TAM)
      columnas = Array.from({ length: cantidad }, () => ({
        y: Math.random() * -window.innerHeight,
        velocidad: 0.4 + Math.random() * 0.9,
        color: COLORES[Math.floor(Math.random() * COLORES.length)],
      }))
    }

    const dibujar = (t) => {
      frame = requestAnimationFrame(dibujar)
      if (t - ultimo < 1000 / FPS) return
      ultimo = t

      // Borra con transparencia: deja una estela que se desvanece
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.12)'
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.globalCompositeOperation = 'source-over'

      ctx.font = `500 ${TAM - 2}px "JetBrains Mono", monospace`
      columnas.forEach((col, i) => {
        const letra = SIMBOLOS[Math.floor(Math.random() * SIMBOLOS.length)]
        // Brillo de color alrededor del símbolo
        ctx.shadowColor = col.color
        ctx.shadowBlur = 14
        ctx.fillStyle = col.color
        ctx.fillText(letra, i * TAM, col.y)
        // La "cabeza" de cada columna se ve casi blanca, como recién encendida
        ctx.fillStyle = 'rgba(255, 240, 255, 0.85)'
        ctx.fillText(letra, i * TAM, col.y + TAM)
        col.y += TAM * col.velocidad
        if (col.y > window.innerHeight + Math.random() * 2000) {
          col.y = 0
          col.velocidad = 0.4 + Math.random() * 0.9
          col.color = COLORES[Math.floor(Math.random() * COLORES.length)]
        }
      })
    }

    ajustar()
    window.addEventListener('resize', ajustar)
    frame = requestAnimationFrame(dibujar)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', ajustar)
    }
  }, [])

  return <canvas ref={canvasRef} className="tk-lluvia" aria-hidden="true" />
}
