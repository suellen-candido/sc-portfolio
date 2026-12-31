import type React from 'react'

import type { SectionId } from '../../data/sections'

type Props = {
  children: React.ReactNode
  /** Sem tone, a etiqueta herda a cor da divisória em que está. */
  tone?: SectionId
  /** "index": etiqueta colada, com filete. "tag": etiqueta de pendurar, com furo. */
  variant?: 'index' | 'tag'
  className?: string
}

/** Etiqueta de papel com texto curto. O texto é conteúdo real, então é lido por leitores de tela. */
export function PaperLabel({ children, tone, variant = 'index', className = '' }: Props) {
  if (variant === 'tag') {
    return (
      <span
        data-section={tone}
        className={`inline-flex items-center gap-2 whitespace-nowrap bg-section py-1.5 pr-3 pl-3.5 text-sm font-medium text-section-ink ${className}`}
        style={{ clipPath: 'polygon(9px 0, 100% 0, 100% 100%, 9px 100%, 0 calc(100% - 9px), 0 9px)' }}
      >
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full border border-section-ink/50 bg-sheet" />
        {children}
      </span>
    )
  }
  return (
    <span
      data-section={tone}
      className={`inline-block whitespace-nowrap rounded-paper bg-section p-1 text-sm font-medium text-section-ink shadow-scrap ${className}`}
    >
      <span className="block rounded-[1px] border border-section-ink/35 px-2.5 py-0.5">{children}</span>
    </span>
  )
}
