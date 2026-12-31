import { ArrowLeft, ArrowRight } from 'lucide-react'

import { ArchiveButton } from '../../components/ArchiveButton'
import { sections, type SectionId } from '../../data/sections'

type Props = {
  current: SectionId
  onSelect: (section: SectionId) => void
}

/** Folhear: divisória anterior e próxima, para quem chegou ao fim da folha. */
export function SheetFooter({ current, onSelect }: Props) {
  const index = sections.findIndex((item) => item.id === current)
  const previous = sections[index - 1]
  const next = sections[index + 1]

  return (
    <div className="mt-10 flex justify-between gap-2">
      {previous && (
        <ArchiveButton
          variant="quiet"
          className="nudge-back -ml-3 px-3"
          aria-label={`Divisória anterior: ${previous.label}`}
          onClick={() => onSelect(previous.id)}
        >
          <ArrowLeft aria-hidden="true" className="nudge-left size-4" />
          {previous.label}
        </ArchiveButton>
      )}
      {next && (
        <ArchiveButton
          variant="quiet"
          className="nudge -mr-3 ml-auto px-3"
          aria-label={`Próxima divisória: ${next.label}`}
          onClick={() => onSelect(next.id)}
        >
          {next.label}
          <ArrowRight aria-hidden="true" className="nudge-x size-4" />
        </ArchiveButton>
      )}
    </div>
  )
}
