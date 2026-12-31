import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'

import { GoldenSpiral } from '../../components/celestial/GoldenSpiral'
import { Lanyard, PaperLabel, Sparkle } from '../../components/decor'
import { ArchiveButton } from '../../components/ArchiveButton'
import { ThemeToggle } from '../../components/ThemeToggle'
import { profile } from '../../data/profile'
import { sections, type SectionId } from '../../data/sections'

import { LinkedInCode } from './LinkedInCode'
import { PhotoFrame } from './PhotoFrame'

type Props = {
  /** Sem divisória, a pasta abre onde estava. */
  onOpenFolder: (section?: SectionId) => void
}

export function BadgePage({ onOpenFolder }: Props) {
  const { leaving, open } = useOpenFolder(onOpenFolder)
  const [firstName, ...lastNames] = profile.name.split(' ')
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-10 sm:px-8">
      <ThemeToggle className="absolute top-4 right-4 z-30" />
      <div className="rise relative isolate w-full max-w-md sm:max-w-2xl lg:max-w-[1168px] lg:pr-32">
        {/* A pasta, atrás do crachá */}
        <div className="relative z-10 rounded-md bg-paper-deep px-4 pt-9 shadow-sheet sm:px-6 xl:px-10">
          <article
            className={`sheet relative rounded-xl bg-sheet px-6 pt-5 pb-8 shadow-lift transition-[transform,opacity] duration-300 ease-paper sm:px-8 xl:px-12 xl:pb-10 ${
              leaving ? '-translate-y-10 opacity-0' : ''
            }`}
          >
            <span
              aria-hidden="true"
              className="mx-auto block h-3.5 w-20 rounded-full border border-rule bg-paper-deep"
            />
            <Lanyard className="absolute bottom-[calc(100%-36px)] left-1/2 -translate-x-1/2" />

            <header className="mt-5 flex items-center justify-between gap-3 border-b border-rule pb-4">
              <p className="font-serif text-lg italic sm:text-xl">{profile.siteName}</p>
              <PaperLabel tone="education" className="tabular-nums">
                {fileCode()}
              </PaperLabel>
            </header>

            <div className="mt-7 grid gap-8 sm:grid-cols-[180px_1fr] lg:grid-cols-[200px_1fr_180px] xl:grid-cols-[232px_1fr_188px] xl:gap-x-10">
              <div className="flex items-end justify-between gap-4 sm:block">
                <PhotoFrame src={profile.photo} alt={profile.photoAlt} name={profile.name} />
                <img src="assets/brilhos.png" alt="" className="float h-auto max-h-32 w-auto min-w-0 flex-shrink object-contain sm:hidden" />
              </div>

              <div className="relative isolate min-w-0">
                <GoldenSpiral className="hero-spiral absolute inset-0 -z-10 size-full" />
                <Sparkle className="twinkle absolute top-1 right-2 size-5 text-gold" />
                <Sparkle outline className="twinkle twinkle-late absolute top-12 right-10 size-3 text-gold" />
                <h1 className="text-[3.25rem] leading-[0.95] tracking-[-0.02em] lg:text-6xl lg:leading-[0.95] xl:text-7xl xl:leading-[0.95]">
                  <span className="block">{firstName}</span> {lastNames.join(' ')}
                </h1>
                <p className="mt-5 text-lg leading-snug text-pretty">
                  {profile.course} —{' '}
                  <abbr title={profile.institution} className="no-underline">
                    {profile.institutionShort}
                  </abbr>
                  , campus {profile.campus}
                </p>

                <dl className="mt-6 space-y-5 border-t border-rule pt-5">
                  <div>
                    <dt className="text-sm text-ink-soft">Áreas de atuação e interesse</dt>
                    <dd>
                      <ul className="mt-1.5 space-y-1 font-medium">
                        {profile.areas.map((area) => (
                          <li key={area}>{area}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-ink-soft">Competências técnicas</dt>
                    <dd className="mt-1.5 font-medium">
                      {profile.skills.length > 0 ? (
                        profile.skills.join(', ')
                      ) : (
                        <span className="block border-b border-dashed border-ink-soft/60 pb-1 font-normal text-ink-soft">
                          A preencher
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col border-t border-rule pt-7 sm:col-span-2 lg:col-span-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <LinkedInCode url={profile.linkedinUrl} />
                <div className="relative mx-auto mt-auto hidden pt-6 lg:block">
                  <img src="assets/brilhos.png" alt="" className="float h-36 w-auto" />
                </div>
              </div>
            </div>
          </article>

          <div className="flex flex-col items-stretch gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center font-hand text-2xl leading-none text-ink-soft">
              o arquivo completo está aqui dentro
            </p>
            <ArchiveButton className="nudge relative" onClick={() => open()}>
              Abrir a pasta
              <ArrowRight aria-hidden="true" className="nudge-x size-4" />
              <Sparkle className="button-star size-3.5" />
            </ArchiveButton>
          </div>
        </div>

        {/* No celular as divisórias só aparecem por baixo da pasta: o botão é o caminho */}
        <div aria-hidden="true" className="-mt-1 flex gap-1.5 px-4 sm:hidden">
          {sections.map((section) => (
            <span key={section.id} data-section={section.id} className="h-6 flex-1 rounded-b-md bg-section" />
          ))}
        </div>

        {/* A partir do tablet, cada divisória abre a pasta já na sua aba */}
        <nav
          aria-label="Abrir a pasta em uma divisória"
          className="-mt-2 hidden flex-wrap gap-1.5 px-6 sm:flex lg:absolute lg:top-14 lg:right-0 lg:mt-0 lg:w-[140px] lg:flex-col lg:gap-2 lg:px-0"
        >
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              data-section={section.id}
              onClick={() => open(section.id)}
              className="min-h-13 flex-auto rounded-b-md bg-section px-2 pt-2 text-sm font-medium whitespace-nowrap text-section-ink transition-transform duration-150 ease-paper hover:translate-y-1 focus-visible:z-20 active:translate-y-0.5 motion-reduce:transition-none lg:min-h-14 lg:flex-none lg:rounded-l-none lg:rounded-r-md lg:pt-0 lg:pr-3 lg:pl-6 lg:text-left lg:text-[0.9375rem] lg:hover:translate-x-1 lg:hover:translate-y-0 lg:active:translate-x-0.5 lg:active:translate-y-0"
            >
              {section.label}
            </button>
          ))}
        </nav>
      </div>
    </main>
  )
}

/** Ao abrir, o crachá sobe pelo cordão e só então a pasta aparece. */
function useOpenFolder(onOpenFolder: Props['onOpenFolder']) {
  const [leaving, setLeaving] = useState(false)
  const [target, setTarget] = useState<SectionId | undefined>()

  useEffect(() => {
    if (!leaving) return
    const timer = window.setTimeout(() => onOpenFolder(target), 260)
    return () => window.clearTimeout(timer)
    // O destino é fixado no clique; não reiniciar a espera a cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaving])

  function open(section?: SectionId) {
    if (leaving) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onOpenFolder(section)
      return
    }
    setTarget(section)
    setLeaving(true)
  }

  return { leaving, open }
}

/** Código da ficha, só com iniciais dos dados do perfil: SC–ADS–UFC. */
function fileCode() {
  const initials = (text: string) =>
    text
      .split(' ')
      .filter((word) => word[0] !== word[0]?.toLowerCase())
      .map((word) => word[0])
      .join('')
  return [initials(profile.name), initials(profile.course), profile.institutionShort].join('–')
}
