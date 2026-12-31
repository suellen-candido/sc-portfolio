import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import { FIRST_SECTION, toSectionId, type SectionId } from './data/sections'
import { BadgePage } from './features/badge/BadgePage'
import { FolderPage } from './features/folder/FolderPage'

/**
 * A tela vem do endereço (#/pasta/research): links diretos, botão "voltar" do
 * navegador e recarregar funcionam, também no GitHub Pages.
 */
export function App() {
  const [hash, setHash] = useState(() => window.location.hash)
  const route = readRoute(hash)
  // Ao voltar do crachá, a pasta reabre onde estava.
  const [lastSection, setLastSection] = useState<SectionId>(route.section ?? FIRST_SECTION)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const sync = () => setHash(window.location.hash)
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    if (route.section) setLastSection(route.section)
  }, [route.section])

  function goTo(path: string) {
    window.location.hash = path
    window.scrollTo(0, 0)
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={route.page}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, transition: { duration: reduceMotion ? 0 : 0.18 } }}
      >
        {route.page === 'folder' ? (
          <FolderPage
            section={route.section ?? lastSection}
            onSectionChange={(next) => {
              window.location.hash = `/pasta/${next}`
            }}
            onBack={() => goTo('/')}
          />
        ) : (
          <BadgePage onOpenFolder={(chosen) => goTo(`/pasta/${chosen ?? lastSection}`)} />
        )}
      </motion.div>
    </AnimatePresence>
  )
}

function readRoute(hash: string): { page: 'badge' | 'folder'; section?: SectionId } {
  const [page, section] = hash.replace(/^#\/?/, '').split('/')
  if (page !== 'pasta') return { page: 'badge' }
  return { page: 'folder', section: section ? toSectionId(section) : undefined }
}
