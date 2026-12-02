import { useEffect, useRef } from 'react'

/*
  Fondo animado de circuitos eléctricos que "viajan" desde el centro hacia afuera,
  con una tormenta: cada tanto cae un rayo y un relámpago ilumina toda la pantalla.
  Se dibuja en tiempo real, así que se ve nítido en cualquier pantalla.

  - Cada pista sale cerca del centro, avanza en una de 8 direcciones (como en una
    placa de circuito), dobla 45° dejando un nodo y acelera al alejarse (perspectiva).
  - Cada línea tiene halo de color + núcleo casi blanco: efecto filamento encendido.
  - Durante el relámpago, todas las pistas brillan más y aceleran.
*/

// Colores neón (RGB) con su peso: más peso = aparece más seguido.
const PALETA = [
  { rgb: '170, 90, 255', peso: 6 },  // violeta eléctrico
  { rgb: '200, 60, 255', peso: 4 },  // magenta violeta
  { rgb: '255, 80, 230', peso: 2 },  // fucsia
  { rgb: '110, 130, 255', peso: 2 }, // azul eléctrico
  { rgb: '61, 255, 31', peso: 2 },  // verde lima del logo
]

const VELOCIDAD = 1          // multiplicador general (2 = el doble de rápido)
const DENSIDAD = 9000        // px² de pantalla por pista (menos = más pistas)
const MAX_PISTAS = 190
const ESTELA = 0.08          // cuánto se borra la estela por cuadro (menos = estelas más largas)
const RAYO_CADA = [1800, 4500] // ms entre rayos (mínimo, máximo)

// Colores de los rayos: se alternan violeta y verde eléctrico
const COLORES_RAYO = [
  { halo: '170, 60, 255', medio: '200, 110, 255', nucleo: '245, 225, 255' }, // violeta
  { halo: '40, 255, 20', medio: '130, 255, 100', nucleo: '235, 255, 225' },  // verde
]

const totalPeso = PALETA.reduce((s, c) => s + c.peso, 0)
const colorAlAzar = () => {
  let r = Math.random() * totalPeso
  for (const c of PALETA) { if ((r -= c.peso) < 0) return c.rgb }
  return PALETA[0].rgb
}
const ANGULO = (i) => (i * Math.PI) / 4 // 8 direcciones
const azar = (a, b) => a + Math.random() * (b - a)

// Núcleo más blanco que el color: mezcla con blanco
const nucleo = (rgb) => rgb.split(',').map((v) => Math.round(+v + (255 - +v) * 0.65)).join(',')

// Genera un rayo quebrado entre dos puntos (desplazamiento del punto medio)
function caminoRayo(x0, y0, x1, y1, desvio) {
  if (desvio < 4) return [[x0, y0], [x1, y1]]
  const mx = (x0 + x1) / 2 + azar(-desvio, desvio)
  const my = (y0 + y1) / 2 + azar(-desvio, desvio) * 0.3
  const a = caminoRayo(x0, y0, mx, my, desvio / 2)
  const b = caminoRayo(mx, my, x1, y1, desvio / 2)
  return [...a.slice(0, -1), ...b]
}

export default function FondoCircuitos() {
  const canvasRef = useRef(null)
  const flashRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const flashEl = flashRef.current
    const ctx = canvas.getContext('2d')
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ancho, alto, cx, cy, radioMax, pistas = [], frame
    let ultimo = performance.now()
    let flash = 0                       // intensidad del relámpago (0 a 1)
    let proximoRayo = ultimo + 1500     // el primero cae enseguida
    let rebotes = []                    // parpadeos programados del relámpago
    let colorRayo = 0                   // índice del color del último rayo

    const crearPista = (p = {}, inicio = false) => {
      const ang = Math.random() * Math.PI * 2
      // Nacen fuera del centro, así la zona del contenido queda más limpia
      const r = radioMax * (inicio ? 0.22 + Math.random() * 0.78 : 0.22 + Math.random() * 0.06)
      p.x = Math.cos(ang) * r
      p.y = Math.sin(ang) * r
      p.dir = Math.round(ang / (Math.PI / 4)) & 7
      p.color = colorAlAzar()
      p.blanco = nucleo(p.color)
      p.espera = 10 + Math.random() * 30
      return p
    }

    const ajustar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      ancho = window.innerWidth
      alto = window.innerHeight
      canvas.width = ancho * dpr
      canvas.height = alto * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cx = ancho / 2
      cy = alto / 2
      radioMax = Math.hypot(cx, cy)
      const cantidad = Math.min(MAX_PISTAS, Math.round((ancho * alto) / DENSIDAD))
      pistas = Array.from({ length: cantidad }, () => crearPista({}, true))
    }

    const trazo = (puntos, rgb, ancho, alpha) => {
      ctx.beginPath()
      ctx.moveTo(puntos[0][0], puntos[0][1])
      for (let i = 1; i < puntos.length; i++) ctx.lineTo(puntos[i][0], puntos[i][1])
      ctx.strokeStyle = `rgba(${rgb}, ${alpha})`
      ctx.lineWidth = ancho
      ctx.stroke()
    }

    // Dibuja un rayo con ramas: halo violeta + núcleo blanco
    const dibujarRayo = (x0, y0, x1, y1, grosor = 1, col = COLORES_RAYO[0]) => {
      const camino = caminoRayo(x0, y0, x1, y1, Math.hypot(x1 - x0, y1 - y0) / 4)
      trazo(camino, col.halo, 24 * grosor, 0.14)
      trazo(camino, col.medio, 8 * grosor, 0.45)
      trazo(camino, col.nucleo, 2.5 * grosor, 1)
      // Ramas
      if (grosor > 0.4) {
        for (let i = 2; i < camino.length - 2; i++) {
          if (Math.random() < 0.08) {
            const [bx, by] = camino[i]
            const largo = azar(60, 220) * grosor
            const ang = Math.atan2(y1 - y0, x1 - x0) + azar(-0.9, 0.9)
            dibujarRayo(bx, by, bx + Math.cos(ang) * largo, by + Math.sin(ang) * largo, grosor * 0.5, col)
          }
        }
      }
    }

    const lanzarTormenta = (t) => {
      const x0 = azar(ancho * 0.1, ancho * 0.9)
      const x1 = x0 + azar(-ancho * 0.25, ancho * 0.25)
      const y1 = azar(alto * 0.5, alto * 1.05)
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      colorRayo = (colorRayo + 1) % COLORES_RAYO.length
      const col = COLORES_RAYO[colorRayo]
      dibujarRayo(x0, -10, x1, y1, 1, col)
      flash = 0.8
      flashEl.style.setProperty('--c', col.halo)
      flashEl.style.setProperty('--x', `${(x0 / ancho) * 100}%`)
      // Doble golpe de luz como un relámpago real (solo 2, para no molestar a personas fotosensibles)
      rebotes = [{ en: t + 200, valor: 0.6, rayo: [x0, x1, y1], col }]
      proximoRayo = t + azar(...RAYO_CADA)
    }

    const nodo = (x, y, r, rgb, alpha) => {
      ctx.beginPath()
      ctx.arc(cx + x, cy + y, r, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(${rgb}, ${alpha})`
      ctx.lineWidth = Math.max(1, r * 0.5)
      ctx.stroke()
    }

    const paso = (dt, t) => {
      // Borra un poco el cuadro anterior: deja estelas que se desvanecen
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.min(1, ESTELA * dt)})`
      ctx.fillRect(0, 0, ancho, alto)
      ctx.globalCompositeOperation = 'lighter' // los brillos se suman, como luz
      ctx.lineCap = 'round'

      // Tormenta
      if (t >= proximoRayo) lanzarTormenta(t)
      rebotes = rebotes.filter((r) => {
        if (t < r.en) return true
        flash = Math.max(flash, r.valor)
        if (r.rayo) dibujarRayo(r.rayo[0] + azar(-15, 15), -10, r.rayo[1], r.rayo[2], 0.8, r.col)
        return false
      })
      flash *= Math.pow(0.9, dt)
      flashEl.style.opacity = flash.toFixed(3)

      const energia = 1 + flash * 1.2 // durante el relámpago todo se enciende

      for (const p of pistas) {
        const f = Math.min(1, Math.hypot(p.x, p.y) / radioMax) // 0 centro, 1 borde
        const v = (0.5 + f * f * 14) * VELOCIDAD * dt * (1 + flash * 0.8)
        const a = ANGULO(p.dir)
        const nx = p.x + Math.cos(a) * v
        const ny = p.y + Math.sin(a) * v
        const grosor = 0.6 + f * 3
        const alpha = Math.min(1, (0.4 + f * 0.6) * energia)

        ctx.beginPath()
        ctx.moveTo(cx + p.x, cy + p.y)
        ctx.lineTo(cx + nx, cy + ny)
        // Halo ancho
        ctx.strokeStyle = `rgba(${p.color}, ${alpha * 0.22})`
        ctx.lineWidth = grosor * 6
        ctx.stroke()
        // Color
        ctx.strokeStyle = `rgba(${p.color}, ${alpha})`
        ctx.lineWidth = grosor * 1.8
        ctx.stroke()
        // Núcleo casi blanco (filamento)
        ctx.strokeStyle = `rgba(${p.blanco}, ${alpha * 0.9})`
        ctx.lineWidth = Math.max(0.6, grosor * 0.6)
        ctx.stroke()

        p.x = nx
        p.y = ny

        // Doblar 45° de vez en cuando, siempre alejándose del centro
        p.espera -= dt
        if (p.espera <= 0 && Math.random() < 0.04 * dt) {
          const nuevo = (p.dir + (Math.random() < 0.5 ? 1 : 7)) & 7
          if (Math.cos(ANGULO(nuevo) - Math.atan2(p.y, p.x)) > 0.3) {
            p.dir = nuevo
            nodo(p.x, p.y, grosor * 1.6 + 1.5, p.blanco, alpha)
          }
          p.espera = 8 + Math.random() * 30
        }

        if (Math.abs(p.x) > cx + 40 || Math.abs(p.y) > cy + 40) crearPista(p)
      }
    }

    const animar = (t) => {
      frame = requestAnimationFrame(animar)
      const dt = Math.min(3, (t - ultimo) / 16.67) // 1 = un cuadro a 60fps
      ultimo = t
      paso(dt, t)
    }

    // Si la pestaña estuvo oculta, no acumular rayos atrasados
    const alVolver = () => { ultimo = performance.now(); proximoRayo = ultimo + 1500 }

    ajustar()
    window.addEventListener('resize', ajustar)
    document.addEventListener('visibilitychange', alVolver)
    if (reducido) {
      proximoRayo = Infinity // sin relámpagos
      for (let i = 0; i < 120; i++) paso(1, 0)
    } else {
      frame = requestAnimationFrame(animar)
    }
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', ajustar)
      document.removeEventListener('visibilitychange', alVolver)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="tk-circuitos" aria-hidden="true" />
      <div ref={flashRef} className="tk-relampago" aria-hidden="true" />
    </>
  )
}
