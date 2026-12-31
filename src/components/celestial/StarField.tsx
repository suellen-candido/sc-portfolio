import { useEffect, useRef } from 'react'

type Star = { x: number; y: number; r: number; depth: number; phase: number; spark: boolean }

/** Constelações em coordenadas relativas à tela (0–1). */
const CONSTELLATIONS: [number, number][][] = [
  [
    [0.04, 0.1],
    [0.09, 0.06],
    [0.13, 0.13],
    [0.11, 0.2],
    [0.17, 0.24],
  ],
  [
    [0.86, 0.3],
    [0.9, 0.24],
    [0.95, 0.28],
    [0.93, 0.37],
    [0.86, 0.3],
  ],
  [
    [0.05, 0.62],
    [0.08, 0.7],
    [0.03, 0.76],
    [0.1, 0.8],
  ],
  [
    [0.82, 0.86],
    [0.88, 0.9],
    [0.92, 0.83],
    [0.97, 0.92],
  ],
]

/** Posições espalhadas pelo ângulo áureo: irregulares, sem aglomerar. */
function makeStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    x: (i * 0.6180339887) % 1,
    y: (i * 0.7548776662 + 0.1) % 1,
    r: 0.6 + ((i * 13) % 10) / 8,
    depth: 0.3 + ((i * 7) % 10) / 12,
    phase: i * 2.39996,
    spark: i % 13 === 0,
  }))
}

export function StarField() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stars: Star[] = []
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let pointerX = 0
    let pointerY = 0
    let colors = { star: '', gold: '', line: '' }

    const readColors = () => {
      const style = getComputedStyle(document.documentElement)
      colors = {
        star: style.getPropertyValue('--sky-star').trim(),
        gold: style.getPropertyValue('--color-gold').trim(),
        line: style.getPropertyValue('--sky-line').trim(),
      }
    }

    const sparkle = (x: number, y: number, size: number) => {
      context.beginPath()
      context.moveTo(x, y - size)
      context.quadraticCurveTo(x, y, x + size, y)
      context.quadraticCurveTo(x, y, x, y + size)
      context.quadraticCurveTo(x, y, x - size, y)
      context.quadraticCurveTo(x, y, x, y - size)
      context.fill()
    }

    const draw = (time: number) => {
      const t = motion.matches ? 0 : time / 1000
      context.clearRect(0, 0, width, height)

      for (const star of stars) {
        // Partículas sobem devagar; as mais próximas, um pouco mais rápido.
        const y = (((star.y * height - t * 5 * star.depth) % height) + height) % height
        const x = star.x * width + Math.sin(t * 0.3 + star.phase) * 8 * star.depth - pointerX * 26 * star.depth
        context.globalAlpha = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(t * 1.3 + star.phase))
        context.fillStyle = star.spark ? colors.gold : colors.star
        if (star.spark) sparkle(x, y - pointerY * 18 * star.depth, star.r * 4.5)
        else {
          context.beginPath()
          context.arc(x, y - pointerY * 18 * star.depth, star.r, 0, Math.PI * 2)
          context.fill()
        }
      }

      CONSTELLATIONS.forEach((points, c) => {
        const at = ([x, y]: [number, number]) =>
          [x * width - pointerX * 12, y * height - pointerY * 8 + Math.sin(t * 0.4 + c) * 3] as const
        context.globalAlpha = 1
        context.strokeStyle = colors.line
        context.lineWidth = 1
        context.beginPath()
        points.forEach((p, i) => (i ? context.lineTo(...at(p)) : context.moveTo(...at(p))))
        context.stroke()
        points.forEach((p, i) => {
          context.globalAlpha = 0.6 + 0.4 * Math.sin(t * 1.1 + i * 2 + c)
          context.fillStyle = colors.gold
          sparkle(...at(p), i % 2 ? 4 : 6.5)
        })
      })
      context.globalAlpha = 1
    }

    // ~30 quadros por segundo bastam para um céu lento.
    const loop = (time: number) => {
      frame = requestAnimationFrame(loop)
      if (time - last < 32) return
      last = time
      draw(time)
    }
    const start = () => {
      cancelAnimationFrame(frame)
      if (motion.matches) draw(0)
      else if (!document.hidden) frame = requestAnimationFrame(loop)
    }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = element.clientWidth
      height = element.clientHeight
      element.width = width * ratio
      element.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      stars = makeStars(Math.min(110, Math.round((width * height) / 12000)))
      start()
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || motion.matches) return
      pointerX = event.clientX / window.innerWidth - 0.5
      pointerY = event.clientY / window.innerHeight - 0.5
    }
    const theme = new MutationObserver(() => {
      readColors()
      start()
    })

    readColors()
    resize()
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('visibilitychange', start)
    motion.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      theme.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('visibilitychange', start)
      motion.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={canvas} className="absolute inset-0 size-full" />
}
