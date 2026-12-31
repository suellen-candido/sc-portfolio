import type React from 'react'
import { useEffect, useRef } from 'react'

import { Sparkle } from '../../components/decor'
import { sections, type SectionId } from '../../data/sections'

type Props = {
  current: SectionId
  onSelect: (section: SectionId) => void
}

/**
 * Desktop: bordas das divisórias empilhadas, cada aba saindo da sua.
 * Celular: faixa de índice rolável, fixa no topo enquanto se lê.
 */
export function FolderTabs({ current, onSelect }: Props) {
  const list = useRef<HTMLUListElement>(null)

  // No celular a faixa rola: mantém a aba atual visível sem mexer na rolagem da página.
  useEffect(() => {
    const strip = list.current
    const button = strip?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!strip || !button) return
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    strip.scrollTo({
      left: button.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2,
      behavior: smooth ? 'smooth' : 'auto',
    })
  }, [current])

  return (
    <nav
      aria-label="Divisórias"
      className="sticky top-0 z-20 bg-paper/90 pt-2 backdrop-blur-sm md:relative md:top-auto md:z-auto md:col-start-2 md:row-start-1 md:bg-transparent md:pt-0"
    >
      {sections.map((item, index) => (
        <span
          key={item.id}
          aria-hidden="true"
          data-section={item.id}
          className="absolute hidden w-2 rounded-r-[2px] bg-section shadow-[inset_2px_0_2px_-1px_rgb(84_60_52/0.22)] md:block"
          style={{ left: index * EDGE, top: 3 + index * 3, bottom: 3 + index * 3 }}
        />
      ))}

      <ul
        ref={list}
        className="relative flex items-end gap-0.5 overflow-x-auto md:sticky md:top-6 md:flex-col md:items-stretch md:gap-2 md:overflow-visible md:pt-14"
      >
        {sections.map((item, index) => {
          const active = item.id === current
          return (
            <li
              key={item.id}
              className="tab-in flex-auto md:flex-none md:pl-(--edge)"
              style={{ '--edge': `${index * EDGE}px`, '--i': index } as React.CSSProperties}
            >
              <button
                type="button"
                data-section={item.id}
                aria-current={active ? 'page' : undefined}
                onClick={() => onSelect(item.id)}
                className={`relative flex w-full items-center justify-center gap-2 rounded-t-md bg-section px-2 text-xs font-medium tracking-tight whitespace-nowrap text-section-ink transition-transform duration-300 ease-paper focus-visible:-outline-offset-2 motion-reduce:transition-none md:h-16 md:w-[calc(100%-0.75rem)] md:justify-between md:rounded-l-none md:rounded-r-lg md:px-4 md:text-[0.9375rem] md:tracking-normal md:shadow-scrap lg:px-5 ${
                  active
                    ? 'h-13 min-w-24 font-semibold md:translate-x-3 md:before:absolute md:before:inset-y-0 md:before:right-full md:before:w-[calc(var(--edge)+0.75rem)] md:before:bg-section'
                    : 'h-11 min-w-24 md:hover:translate-x-1.5'
                }`}
              >
                {item.label}
                {active && <Sparkle className="twinkle hidden size-3.5 shrink-0 text-section-ink lg:block" />}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Largura visível da borda de cada divisória, em px. */
const EDGE = 5
