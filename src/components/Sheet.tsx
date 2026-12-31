/** Peças comuns às folhas da pasta. */
import type React from 'react'
import { ArrowUpRight } from 'lucide-react'

import { GoldenSpiral } from './celestial/GoldenSpiral'
import { Sparkle, WashiTape } from './decor'
import { sections, type SectionId } from '../data/sections'

export function SheetHeading({ section, title, subtitle }: { section: SectionId | 'lattes'; title: string; subtitle: string }) {
  // A espiral ganha um termo de Fibonacci a cada divisória.
  const terms = sections.findIndex((item) => item.id === section) + 3
  return (
    <>
      <WashiTape tone={section as SectionId} className="absolute -top-14 right-2 w-28 rotate-3 md:-top-16" />
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="heading-in text-4xl leading-none md:text-5xl">{title}</h1>
          <p className="mt-3 text-ink-soft">{subtitle}</p>
        </div>
        <span aria-hidden="true" className="relative mt-1 hidden shrink-0 min-[400px]:block">
          <GoldenSpiral upto={terms} fit weight={1 / 55} className="spiral-glyph h-16 w-24 md:h-20 md:w-32" />
          <Sparkle className="twinkle absolute -top-2 -right-2 size-4 text-gold" />
        </span>
      </header>
    </>
  )
}

export function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="border-b-2 border-section pb-2 text-2xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

/** Campo ainda sem informação: nunca um valor inventado. */
export function Pending({ children }: { children: React.ReactNode }) {
  return <span className="font-normal text-ink-soft italic">{children}</span>
}

export function Chips({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-paper border border-section-ink/30 bg-section/55 px-2.5 py-1 text-sm">
          {item}
        </li>
      ))}
    </ul>
  )
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 marker:text-section-ink">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="nudge inline-flex min-h-11 items-center gap-1 font-medium wrap-anywhere underline decoration-ink-soft/50 underline-offset-4 hover:decoration-ink"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="nudge-up size-4 shrink-0" />
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
