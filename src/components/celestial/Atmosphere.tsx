import { useEffect, useRef } from 'react'

import { GoldenSpiral } from './GoldenSpiral'
import { StarField } from './StarField'

/**
 * Céu do arquivo, fixo atrás de tudo: névoa, espiral, circuitos e estrelas.
 * O parallax usa só as variáveis --px/--py/--sy lidas pelas camadas.
 */
export function Atmosphere({ upto }: { upto: number }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = root.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let px = 0
    let py = 0
    const paint = () => {
      frame = 0
      element.style.setProperty('--px', px.toFixed(3))
      element.style.setProperty('--py', py.toFixed(3))
      element.style.setProperty('--sy', String(Math.min(window.scrollY, 1600)))
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(paint)
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      px = event.clientX / window.innerWidth - 0.5
      py = event.clientY / window.innerHeight - 0.5
      schedule()
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  return (
    <div ref={root} aria-hidden="true" className="sky">
      <div className="sky-nebula sky-nebula-a" />
      <div className="sky-nebula sky-nebula-b" />
      <div className="sky-nebula sky-nebula-c" />
      <div className="sky-layer sky-spiral">
        <GoldenSpiral upto={upto} numbers weight={1 / 800} className="size-full" />
      </div>
      <Circuit className="sky-layer sky-circuit-a" />
      <Circuit className="sky-layer sky-circuit-b" />
      <span className="sky-layer sky-code" style={{ left: '4%', top: '22%' }}>
        {'</>'}
      </span>
      <span className="sky-layer sky-code" style={{ right: '6%', top: '74%' }}>
        {'{ }'}
      </span>
      <span className="sky-layer sky-code" style={{ left: '7%', top: '86%' }}>
        φ = 1.618…
      </span>
      <StarField />
    </div>
  )
}

function Circuit({ className }: { className: string }) {
  const trace = 'M0 20H60L80 40H130M0 70H34L58 94H100L116 110V150M0 120H20L44 144V190'
  return (
    <svg viewBox="0 0 140 200" fill="none" className={className}>
      <path d={trace} className="circuit-line" />
      <path d={trace} className="circuit-pulse" pathLength={100} />
      {[
        [130, 40],
        [116, 150],
        [44, 190],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" className="circuit-node" />
      ))}
    </svg>
  )
}
