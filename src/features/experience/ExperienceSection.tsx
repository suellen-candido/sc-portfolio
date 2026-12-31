import { ImageGallery } from '../../components/images/ImageGallery'
import { experiences } from '../../data/experience'
import { ExternalLink, Pending, SheetHeading } from '../../components/Sheet'

export function ExperienceSection() {
  return (
    <>
      <SheetHeading
        section="experience"
        title="Experience"
        subtitle="Pesquisa, produto, projetos e atividades acadêmicas"
      />
      <ol className="mt-9 border-l-2 border-section">
        {experiences.map((item) => (
          <li key={item.title} className="relative pb-8 pl-6 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[7px] size-3 rounded-full border-2 border-section-ink bg-sheet"
            />
            <p className="text-sm font-medium text-section-ink">{item.category}</p>
            <h2 className="mt-1 text-xl leading-snug">{item.title}</h2>
            <p className="text-sm">
              {item.place && <>{item.place} · </>}
              {item.period || <Pending>Período a informar</Pending>}
            </p>
            <p className="mt-2 max-w-2xl leading-relaxed">{item.description}</p>
            {item.images && <ImageGallery images={item.images} title={item.title} />}
            {item.url && <ExternalLink href={item.url}>Ler a notícia</ExternalLink>}
          </li>
        ))}
      </ol>
    </>
  )
}
