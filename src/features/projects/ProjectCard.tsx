import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { ImageGallery } from '../../components/images/ImageGallery'
import { ImageSlot } from '../../components/images/ImageSlot'
import { Sparkle } from '../../components/decor'
import { Bullets, Chips, ExternalLink, Pending } from '../../components/Sheet'
import type { Project } from '../../data/projects'
import { safeUrl } from '../../lib/url'

type Props = {
  project: Project
  index: number
  open: boolean
  onToggle: () => void
}

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * Um projeto como pasta. A capa bascula, as folhas sobem e a ficha se desdobra
 * logo abaixo da fileira; ao fechar, o movimento é o inverso.
 */
export function ProjectCard({ project, index, open, onToggle }: Props) {
  const reduceMotion = useReducedMotion()
  const [settled, setSettled] = useState(false)
  const repoUrl = safeUrl(project.repoUrl)
  const demoUrl = safeUrl(project.demoUrl)
  const panelId = `panel-${project.id}`
  // Em duas colunas, a ficha vem depois do par; em uma, logo depois da própria pasta.
  const order = { '--folder': index * 2, '--sheet-1': index * 2 + 1, '--sheet-2': (index | 1) * 2 + 1 }

  const close = () => {
    onToggle()
    document.getElementById(`toggle-${project.id}`)?.focus()
  }

  return (
    <>
      <article
        aria-labelledby={`project-${project.id}`}
        className="folder order-(--folder)"
        data-open={open || undefined}
        style={order as React.CSSProperties}
      >
        <span aria-hidden="true" className="folder-back" />
        <span aria-hidden="true" className="folder-paper folder-paper-a" />
        <span aria-hidden="true" className="folder-paper folder-paper-b" />
        <div className="folder-front">
          <div className="flex min-h-7 items-start justify-between gap-2">
            {project.status ? (
              <p className="rounded-full border border-section-ink/35 bg-sheet/70 px-2.5 py-0.5 text-xs font-medium text-section-ink">
                {project.status}
              </p>
            ) : (
              <span />
            )}
            <Sparkle className="folder-star size-4 shrink-0 text-gold" />
          </div>
          <h2 id={`project-${project.id}`} className="mt-3 text-2xl leading-tight">
            <button
              type="button"
              id={`toggle-${project.id}`}
              className="folder-toggle text-left"
              aria-expanded={open}
              aria-controls={open ? panelId : undefined}
              onClick={onToggle}
            >
              {project.title}
            </button>
          </h2>
          {project.kind && <p className="mt-2 text-sm font-medium text-section-ink">{project.kind}</p>}
          {(project.role || project.period) && (
            <p className="mt-1 text-sm">{[project.role, project.period].filter(Boolean).join(' · ')}</p>
          )}
          <p aria-hidden="true" className="mt-auto pt-3 text-sm font-medium text-section-ink">
            {open ? 'Fechar pasta' : 'Abrir pasta'}
          </p>
        </div>
      </article>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key={panelId}
            id={panelId}
            role="region"
            aria-labelledby={`project-${project.id}`}
            className={`order-(--sheet-1) col-span-full @xl:order-(--sheet-2) ${settled ? '' : 'overflow-hidden'}`}
            style={order as Record<string, number>}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.48, ease: EASE }}
            onAnimationStart={() => setSettled(false)}
            onAnimationComplete={(target) => {
              if (typeof target === 'object' && 'opacity' in target && target.opacity === 1) {
                setSettled(true)
                document.getElementById(panelId)?.scrollIntoView({
                  block: 'nearest',
                  behavior: reduceMotion ? 'auto' : 'smooth',
                })
              }
            }}
            onKeyDown={(event) => event.key === 'Escape' && close()}
          >
            <div className="folder-sheet unfold">
              <p className="font-serif text-xl">{project.title}</p>
              {project.image && (
                <ImageSlot
                  src={project.image}
                  alt={`Capa do projeto ${project.title}`}
                  placeholder="Capa a adicionar"
                  className="mt-4 md:aspect-[5/2]"
                />
              )}
              <p className="mt-3 max-w-2xl leading-relaxed">
                {project.summary || <Pending>Descrição em breve</Pending>}
              </p>
              {project.details.map((detail) => (
                <div key={detail.label} className="mt-4">
                  <h3 className="mb-1 font-sans text-sm font-semibold text-section-ink">{detail.label}</h3>
                  <Bullets items={detail.items} />
                </div>
              ))}
              {project.technologies.length > 0 && (
                <div className="mt-4">
                  <Chips items={project.technologies} label="Tecnologias e conceitos" />
                </div>
              )}
              {project.images.length > 0 && <ImageGallery images={project.images} title={project.title} />}
              <div className="mt-4 flex flex-wrap items-center gap-x-6 border-t border-rule pt-2">
                {repoUrl && <ExternalLink href={repoUrl}>Repositório</ExternalLink>}
                {demoUrl && <ExternalLink href={demoUrl}>Ver página</ExternalLink>}
                <button type="button" className="ml-auto min-h-11 px-3 text-sm font-medium underline" onClick={close}>
                  Fechar pasta
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
