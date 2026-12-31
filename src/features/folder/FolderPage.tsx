import type React from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

import { ArchiveButton } from '../../components/ArchiveButton'
import { profile } from '../../data/profile'
import type { SectionId } from '../../data/sections'

import { ThemeToggle } from '../../components/ThemeToggle'
import { AboutSection } from '../about/AboutSection'
import { CertificatesSection } from '../certificates/CertificatesSection'
import { EducationSection } from '../education/EducationSection'
import { ExperienceSection } from '../experience/ExperienceSection'
import { ProjectsSection } from '../projects/ProjectsSection'
import { ResearchSection } from '../research/ResearchSection'
import { TechnologiesSection } from '../technologies/TechnologiesSection'
import { FolderTabs } from './FolderTabs'
import { SheetFooter } from './SheetFooter'

type Props = {
  section: SectionId
  onSectionChange: (section: SectionId) => void
  onBack: () => void
}

/** A pasta aberta: documento à esquerda, divisórias à direita (faixa de índice no topo, no celular). */
export function FolderPage({ section, onSectionChange, onBack }: Props) {
  const reduceMotion = useReducedMotion()
  const Section = SECTIONS[section]
  return (
    <main
      data-section={section}
      className="min-h-screen px-2 pt-3 pb-8 md:px-10 md:pt-6 md:pb-12"
    >
      <div className="relative mx-auto max-w-6xl">
        <header className="flex items-center justify-between gap-4 px-2 pb-1 md:items-end md:px-0 md:pb-0">
          <ArchiveButton variant="quiet" className="-ml-3 px-3 md:mb-2" onClick={onBack}>
            <ArrowLeft aria-hidden="true" className="size-4" />
            Voltar ao crachá
          </ArchiveButton>
          {/* No desktop, o nome do arquivo vira a orelha da capa da pasta */}
          <p className="relative z-10 ml-auto hidden font-serif sm:block md:ml-0 text-lg whitespace-nowrap italic md:mr-44 md:-mb-px md:rounded-t-lg md:border md:border-b-0 md:border-rule md:bg-paper-deep md:px-7 md:pt-2.5 md:pb-2 lg:mr-56 lg:text-xl">
            {profile.siteName}
          </p>
          <ThemeToggle className="md:absolute md:top-3 md:right-6" />
        </header>

        <div className="relative md:mt-0 md:grid md:grid-cols-[minmax(0,1fr)_9.75rem] md:py-4 lg:grid-cols-[minmax(0,1fr)_11.75rem]">
          {/* Capa da pasta */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-22 -left-4 hidden rounded-lg border border-rule bg-paper-deep/80 shadow-sheet md:block lg:right-28"
          />

          <FolderTabs current={section} onSelect={onSectionChange} />

          {/* A borda colorida é a divisória ativa, sob a folha */}
          <div className="relative bg-section pt-2 transition-colors duration-200 ease-paper md:col-start-1 md:row-start-1 md:rounded-l-paper md:pt-2.5 md:pr-2.5">
            <article className="sheet relative flex min-h-[34rem] flex-col rounded-paper bg-sheet px-5 pt-8 pb-5 shadow-scrap md:min-h-[45rem] md:pt-10 md:pr-10 md:pl-16 lg:pr-14 lg:pl-20">
              <PunchedHoles />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={section}
                  className="section-content relative flex-1"
                  initial={{ opacity: 0, x: reduceMotion ? 0 : 28, rotate: reduceMotion ? 0 : 0.6 }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotate: 0,
                    transition: { duration: reduceMotion ? 0 : 0.36, ease: [0.22, 1, 0.36, 1] },
                  }}
                  exit={{ opacity: 0, x: reduceMotion ? 0 : -18, transition: { duration: reduceMotion ? 0 : 0.14 } }}
                >
                  <Section />
                </motion.div>
              </AnimatePresence>
              <SheetFooter
                current={section}
                onSelect={(next) => {
                  onSectionChange(next)
                  window.scrollTo(0, 0)
                }}
              />
            </article>
          </div>
        </div>
      </div>
    </main>
  )
}

const SECTIONS: Record<SectionId, React.ComponentType> = {
  about: AboutSection,
  education: EducationSection,
  experience: ExperienceSection,
  research: ResearchSection,
  projects: ProjectsSection,
  technologies: TechnologiesSection,
  certificates: CertificatesSection,
}

/** Furos de arquivo na margem da folha. */
function PunchedHoles() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-y-0 left-5 hidden flex-col justify-between py-24 md:flex lg:left-6"
    >
      {[0, 1, 2].map((hole) => (
        <span key={hole} className="size-4 rounded-full bg-paper-deep shadow-[inset_0_1px_2px_rgb(84_60_52/0.35)]" />
      ))}
    </div>
  )
}
