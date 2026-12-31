import type { SectionId } from '../../data/sections'

type Props = {
  /** Cor das pétalas. */
  tone?: SectionId
  /** Posição, tamanho e rotação. */
  className?: string
}

/** Ramo de flores silvestres prensadas, chapado como num herbário. */
export function PressedSprig({ tone = 'education', className = 'h-44 w-auto' }: Props) {
  return (
    <svg viewBox="0 0 124 220" fill="none" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <g stroke="var(--color-stem)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M60 216C58 170 66 130 60 90C56 64 62 44 66 26" />
        <path d="M62 126C74 112 88 106 97 86" />
        <path d="M60 92C48 82 36 76 28 56" />
        <path d="M59 66C68 60 78 58 86 48" />
      </g>

      <Leaf x={60} y={186} angle={-38} scale={1.15} />
      <Leaf x={61} y={156} angle={208} scale={1.05} />
      <Leaf x={77} y={113} angle={4} scale={0.62} />
      <Leaf x={44} y={80} angle={172} scale={0.6} />
      <Leaf x={62} y={112} angle={222} scale={0.72} />

      <Flower x={66} y={23} size={1} tone={tone} />
      <Flower x={99} y={82} size={0.84} tone={tone} turn={24} />
      <Flower x={26} y={52} size={0.9} tone={tone} turn={50} />

      {/* Botão ainda fechado */}
      <path
        d="M85 49C82 42 86 36 92 34C95 40 93 47 85 49Z"
        fill={`var(--color-${tone})`}
        stroke={`var(--color-${tone}-ink)`}
        strokeOpacity="0.4"
        strokeWidth="0.8"
      />
    </svg>
  )
}

function Leaf({ x, y, angle, scale }: { x: number; y: number; angle: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d="M0 0C7-10 22-12 36-2C24 8 9 9 0 0Z" fill="var(--color-leaf)" />
      <path d="M0 0C12-2 22-3 31-2" stroke="var(--color-stem)" strokeWidth="0.9" />
    </g>
  )
}

function Flower(props: { x: number; y: number; size: number; tone: SectionId; turn?: number }) {
  const { x, y, size, tone, turn = 0 } = props
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
      {PETALS.map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M0 0C-9-6-9-17-2-19C0-17.5 0-17.5 2-19C9-17 9-6 0 0Z"
          fill={`var(--color-${tone})`}
          stroke={`var(--color-${tone}-ink)`}
          strokeOpacity="0.4"
          strokeWidth="0.8"
        />
      ))}
      <circle r="3.4" fill={`var(--color-${tone}-ink)`} fillOpacity="0.7" />
    </g>
  )
}

const PETALS = [0, 74, 143, 214, 287]
