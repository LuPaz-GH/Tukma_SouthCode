import { useEffect, useRef } from 'react'

/*
  Fondo "Cielo del Sur": el cielo nocturno del hemisferio sur.
  - Estrellas que titilan, en capas con profundidad (se mueven con el mouse y el scroll).
  - Algunas estrellas son "nodos" que se conectan con líneas: una red, como el código.
    El mouse también se conecta a los nodos cercanos.
  - La Cruz del Sur brilla arriba a la derecha (el "South" del nombre).
  - Cada tanto cruza una estrella fugaz.
*/

const CELESTE = '92, 225, 255'
const VERDE = '61, 255, 31'
const DISTANCIA_RED = 150      // px: hasta qué distancia se unen dos nodos
const DISTANCIA_MOUSE = 200    // px: hasta qué distancia el mouse se une a los nodos
const FUGAZ_CADA = [2500, 6500] // ms entre estrellas fugaces

// Cruz del Sur: posición relativa de sus 5 estrellas (y crece hacia abajo) y su brillo
const CRUZ = [
  { nombre: 'Gacrux', x: 0.05, y: -1, r: 2.6 },
  { nombre: 'Acrux', x: -0.06, y: 1, r: 3.2 },
  { nombre: 'Mimosa', x: -0.62, y: -0.08, r: 3 },
  { nombre: 'Delta', x: 0.55, y: -0.22, r: 2.2 },
  { nombre: 'Épsilon', x: 0.3, y: 0.5, r: 1.5 },
]

const azar = (a, b) => a + Math.random() * (b - a)

export default function CieloSur() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ancho, alto, estrellas = [], nodos = [], fugaces = [], frame
    let ultimo = performance.now()
    let proximaFugaz = ultimo + 1500
    const mouse = { x: -9999, y: -9999, px: 0, py: 0 } // px/py: parallax suavizado

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      ancho = window.innerWidth
      alto = window.innerHeight
      canvas.width = ancho * dpr
      canvas.height = alto * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const area = ancho * alto
      const liviano = ancho < 768 || (navigator.hardwareConcurrency || 8) <= 4
      estrellas = Array.from({ length: Math.round(area / (liviano ? 6000 : 3800)) }, () => {
        const tinte = Math.random()
        return {
          x: Math.random() * ancho,
          y: Math.random() * alto,
          z: azar(0.2, 1),                 // profundidad: 1 = más cerca
          r: azar(0.3, 1.4),
          fase: Math.random() * Math.PI * 2,
          vel: azar(0.5, 2),
          color: tinte < 0.75 ? '235, 242, 255' : tinte < 0.95 ? CELESTE : VERDE,
        }
      })
      nodos = Array.from({ length: Math.min(liviano ? 35 : 60, Math.round(area / 22000)) }, () => ({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        vx: azar(-0.15, 0.15),
        vy: azar(-0.15, 0.15),
        r: azar(1.2, 2.2),
      }))
    }

    // Estrella con destello en cruz (4 puntas)
    const destello = (x, y, r, rgb, alpha) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r * 6)
      g.addColorStop(0, `rgba(${rgb}, ${alpha})`)
      g.addColorStop(0.25, `rgba(${rgb}, ${alpha * 0.35})`)
      g.addColorStop(1, `rgba(${rgb}, 0)`)
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(x, y, r * 6, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = `rgba(${rgb}, ${alpha * 0.6})`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(x - r * 7, y); ctx.lineTo(x + r * 7, y)
      ctx.moveTo(x, y - r * 7); ctx.lineTo(x, y + r * 7)
      ctx.stroke()
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha + 0.2)})`
      ctx.beginPath()
      ctx.arc(x, y, r * 0.7, 0, Math.PI * 2)
      ctx.fill()
    }

    const dibujarCruz = (t) => {
      const escala = Math.min(ancho, alto) * (ancho < 768 ? 0.09 : 0.12)
      const cx = ancho * (ancho < 768 ? 0.84 : 0.86) + mouse.px * 0.6
      const cy = alto * 0.24 + mouse.py * 0.6
      const p = CRUZ.map((s) => ({ ...s, X: cx + s.x * escala, Y: cy + s.y * escala }))
      // Líneas de la constelación
      ctx.setLineDash([4, 6])
      ctx.strokeStyle = `rgba(${CELESTE}, 0.28)`
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(p[0].X, p[0].Y); ctx.lineTo(p[1].X, p[1].Y)
      ctx.moveTo(p[2].X, p[2].Y); ctx.lineTo(p[3].X, p[3].Y)
      ctx.stroke()
      ctx.setLineDash([])
      p.forEach((s, i) => {
        const pulso = 0.75 + 0.25 * Math.sin(t / 900 + i * 1.7)
        destello(s.X, s.Y, s.r, i === 1 ? VERDE : '220, 240, 255', 0.9 * pulso)
      })
      ctx.font = '11px "JetBrains Mono", monospace'
      ctx.fillStyle = `rgba(${CELESTE}, 0.45)`
      ctx.textAlign = 'center'
      ctx.fillText('// cruz del sur', cx, cy + escala * 1.5)
    }

    const lanzarFugaz = (t) => {
      const verde = Math.random() < 0.3
      fugaces.push({
        x: azar(ancho * 0.3, ancho * 1.1),
        y: azar(-50, alto * 0.35),
        vx: -azar(9, 15),
        vy: azar(4, 7),
        vida: 1,
        color: verde ? VERDE : CELESTE,
      })
      proximaFugaz = t + azar(...FUGAZ_CADA)
    }

    const dibujar = (t, dt) => {
      ctx.clearRect(0, 0, ancho, alto)
      // Parallax suave hacia el mouse
      const objetivoX = mouse.x > -9000 ? (mouse.x / ancho - 0.5) * -30 : 0
      const objetivoY = mouse.y > -9000 ? (mouse.y / alto - 0.5) * -30 : 0
      mouse.px += (objetivoX - mouse.px) * 0.05 * dt
      mouse.py += (objetivoY - mouse.py) * 0.05 * dt
      const scroll = window.scrollY

      // Estrellas
      for (const s of estrellas) {
        const brillo = 0.45 + 0.55 * Math.abs(Math.sin(t / 1000 * s.vel + s.fase))
        let x = s.x + mouse.px * s.z
        let y = (s.y - scroll * 0.08 * s.z + mouse.py * s.z) % alto
        if (y < 0) y += alto
        ctx.fillStyle = `rgba(${s.color}, ${brillo * (0.25 + s.z * 0.55)})`
        const tam = s.r * (0.6 + s.z * 0.6) * 1.6
        ctx.fillRect(x - tam / 2, y - tam / 2, tam, tam)
      }

      // Red de nodos
      for (const n of nodos) {
        n.x += n.vx * dt; n.y += n.vy * dt
        if (n.x < 0 || n.x > ancho) n.vx *= -1
        if (n.y < 0 || n.y > alto) n.vy *= -1
      }
      ctx.lineWidth = 1
      for (let i = 0; i < nodos.length; i++) {
        const a = nodos[i]
        for (let j = i + 1; j < nodos.length; j++) {
          const b = nodos[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < DISTANCIA_RED * DISTANCIA_RED) {
            const d = Math.sqrt(d2)
            ctx.strokeStyle = `rgba(${CELESTE}, ${(1 - d / DISTANCIA_RED) * 0.22})`
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
        // Conexión con el mouse (verde, como el logo)
        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (dm < DISTANCIA_MOUSE) {
          ctx.strokeStyle = `rgba(${VERDE}, ${(1 - dm / DISTANCIA_MOUSE) * 0.6})`
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke()
        }
        ctx.fillStyle = `rgba(${CELESTE}, 0.85)`
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill()
      }

      dibujarCruz(t)

      // Estrellas fugaces
      if (t >= proximaFugaz) lanzarFugaz(t)
      fugaces = fugaces.filter((f) => {
        f.x += f.vx * dt; f.y += f.vy * dt; f.vida -= 0.012 * dt
        const largo = 14
        const g = ctx.createLinearGradient(f.x, f.y, f.x - f.vx * largo, f.y - f.vy * largo)
        g.addColorStop(0, `rgba(255, 255, 255, ${f.vida})`)
        g.addColorStop(0.2, `rgba(${f.color}, ${f.vida * 0.8})`)
        g.addColorStop(1, `rgba(${f.color}, 0)`)
        ctx.strokeStyle = g
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(f.x - f.vx * largo, f.y - f.vy * largo); ctx.stroke()
        return f.vida > 0 && f.x > -300 && f.y < alto + 300
      })
    }

    // El fondo se dibuja a ~30 cuadros por segundo: se ve igual de suave y usa la mitad de procesador
    const animar = (t) => {
      frame = requestAnimationFrame(animar)
      if (t - ultimo < 31) return
      const dt = Math.min(4, (t - ultimo) / 16.67)
      ultimo = t
      dibujar(t, dt)
    }

    // El foco de luz con la grilla verde es un círculo chico que se mueve con el mouse
    // (mover un elemento chico es mucho más liviano que redibujar toda la pantalla)
    const foco = document.getElementById('tk-foco-mouse')
    const RADIO = 260, CELDA = 56
    const alMover = (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY
      if (!foco) return
      const fx = e.clientX - RADIO, fy = e.clientY - RADIO
      foco.style.transform = `translate3d(${fx}px, ${fy}px, 0)`
      // la grilla del foco se corre para quedar alineada con la grilla de fondo
      const gx = -(((fx % CELDA) + CELDA) % CELDA), gy = -(((fy % CELDA) + CELDA) % CELDA)
      foco.style.backgroundPosition = `0 0, ${gx}px ${gy}px, ${gx}px ${gy}px`
      foco.style.opacity = 1
    }
    const alSalir = () => {
      mouse.x = -9999; mouse.y = -9999
      if (foco) foco.style.opacity = 0
    }
    const alVolver = () => { ultimo = performance.now(); proximaFugaz = ultimo + 1500 }

    ajustar()
    window.addEventListener('resize', ajustar)
    if (reducido) {
      proximaFugaz = Infinity
      dibujar(0, 0)
      window.addEventListener('resize', () => dibujar(0, 0))
    } else {
      window.addEventListener('mousemove', alMover)
      document.addEventListener('mouseleave', alSalir)
      document.addEventListener('visibilitychange', alVolver)
      frame = requestAnimationFrame(animar)
    }
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', ajustar)
      window.removeEventListener('mousemove', alMover)
      document.removeEventListener('mouseleave', alSalir)
      document.removeEventListener('visibilitychange', alVolver)
    }
  }, [])

  return <canvas ref={canvasRef} className="tk-cielo" aria-hidden="true" />
}
