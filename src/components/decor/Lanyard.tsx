import type { SectionId } from '../../data/sections'

type Props = {
  tone?: SectionId
  /** Posição. A peça se ancora pela base: o gancho entra no furo do crachá. */
  className?: string
}

/** Fita de cetim que desce do topo da tela e termina no gancho do crachá. */
export function Lanyard({ tone = 'education', className = '' }: Props) {
  const satin = `var(--color-${tone})`
  const edge = `color-mix(in srgb, var(--color-${tone}-ink) 28%, ${satin})`
  return (
    <span aria-hidden="true" className={`pointer-events-none flex flex-col items-center ${className}`}>
      {/* Mais alta que a tela; quem usa corta o excesso com overflow-hidden */}
      <span
        className="block h-screen w-9"
        style={{
          backgroundColor: satin,
          boxShadow: `inset 3px 0 0 ${satin}, inset 4px 0 0 ${edge}, inset -3px 0 0 ${satin}, inset -4px 0 0 ${edge}`,
        }}
      />
      <svg viewBox="0 0 48 50" className="-mt-1 block h-[50px] w-12" fill="none">
        <rect x="3" y="0" width="42" height="10" rx="2" fill="var(--color-clip)" />
        <circle cx="24" cy="16" r="5" stroke="var(--color-clip)" strokeWidth="2.5" />
        <rect x="17" y="21" width="14" height="27" rx="7" stroke="var(--color-clip)" strokeWidth="2.5" />
      </svg>
    </span>
  )
}
