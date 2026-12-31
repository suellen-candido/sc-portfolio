import { useState } from 'react'

import { ImageGallery } from '../../components/images/ImageGallery'
import { ExternalLink, SheetHeading } from '../../components/Sheet'
import { profile } from '../../data/profile'
import { research, type Research } from '../../data/research'
import { isEditing } from '../../lib/editing'
import { ResearchEditor } from './ResearchEditor'

export function ResearchSection() {
  const [draft, setDraft] = useState<Research[] | null>(null)

  return (
    <>
      <SheetHeading section="research" title="Research" subtitle="Iniciação científica, workshop e currículo Lattes" />
      <p className="mt-4">
        <ExternalLink href={profile.lattesUrl}>Currículo Lattes (CNPq)</ExternalLink>
      </p>
      {isEditing && <ResearchEditor onPreview={setDraft} />}
      {(draft ?? research).map((item) => (
        <article
          key={item.id}
          aria-labelledby={`research-${item.id}`}
          className="orbit mt-9 rounded-paper border border-section-ink/30 bg-section/35 p-5"
        >
          <p className="text-sm font-medium text-section-ink">{item.program}</p>
          <h2 id={`research-${item.id}`} className="mt-1 text-2xl leading-tight md:text-3xl">
            {item.title}
          </h2>
          <p className="mt-1 font-medium">{item.period}</p>
          <p className="mt-3 max-w-2xl leading-relaxed">{item.summary}</p>
          {item.images.length > 0 && <ImageGallery images={item.images} title={item.title} minSlots={2} />}
          {item.url && <ExternalLink href={item.url}>Ler a notícia no site do campus</ExternalLink>}
        </article>
      ))}
    </>
  )
}
