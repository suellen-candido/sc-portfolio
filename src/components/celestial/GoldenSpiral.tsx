import type React from 'react'

import { FIBONACCI, TURNS, spiralBox } from './spiral'

type Props = {
  /** Quantos termos aparecem desenhados. */
  upto?: number
  /** Ajusta o enquadramento aos termos visíveis (a espiral "cresce"). */
  fit?: boolean
  squares?: boolean
  numbers?: boolean
  /** Espessura do traço, como fração da largura do desenho. */
  weight?: number
  className?: string
}

/** Decorativa: os traços se desenham um após o outro (ver .spiral-arc em celestial.css). */
export function GoldenSpiral({ upto = FIBONACCI.length, fit, squares = true, numbers, weight = 1 / 450, className = '' }: Props) {
  const box = spiralBox(fit ? upto : FIBONACCI.length)
  const stroke = Number(box.split(' ')[2]) * weight
  return (
    <svg
      viewBox={box}
      style={{ '--stroke': stroke } as React.CSSProperties}
      aria-hidden="true"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      {TURNS.map((turn, index) => (
        <g
          key={index}
          className="spiral-turn"
          data-on={index < upto || undefined}
          style={{ '--i': index } as React.CSSProperties}
        >
          {squares && (
            <rect className="spiral-square" x={turn.square.x} y={turn.square.y} width={turn.size} height={turn.size} />
          )}
          <path className="spiral-arc" d={turn.arc} pathLength={1} />
          {numbers && turn.size >= 5 && (
            <text
              className="spiral-number"
              x={turn.square.x + turn.size / 2}
              y={turn.square.y + turn.size / 2}
              fontSize={Math.max(1.2, turn.size * 0.11)}
            >
              {turn.size}
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}
