import type { SectionId } from '../../data/sections'

type Props = {
  tone?: SectionId
  pattern?: 'plain' | 'stripe' | 'dot'
  /** Posição, tamanho e rotação: "absolute -top-3 left-8 w-28 -rotate-3". */
  className?: string
}

/** Fita adesiva de papel, com as pontas picotadas. */
export function WashiTape({ tone = 'education', pattern = 'plain', className = '' }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-6 w-24 opacity-100 ${className}`}
      style={{
        backgroundColor: `var(--color-${tone})`,
        backgroundImage: PATTERNS[pattern],
        backgroundSize: pattern === 'dot' ? '9px 9px' : undefined,
        clipPath: TORN_ENDS,
      }}
    />
  )
}

const PATTERNS = {
  plain: undefined,
  stripe: 'repeating-linear-gradient(115deg, transparent 0 7px, rgb(253 250 245 / 0.6) 7px 10px)',
  dot: 'radial-gradient(circle, rgb(253 250 245 / 0.85) 1.4px, transparent 1.6px)',
}

const TORN_ENDS =
  'polygon(0 0, 100% 0, calc(100% - 3px) 17%, 100% 34%, calc(100% - 3px) 50%, 100% 67%, calc(100% - 3px) 84%, 100% 100%, 0 100%, 3px 84%, 0 67%, 3px 50%, 0 34%, 3px 17%)'
