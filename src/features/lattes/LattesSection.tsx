import { Block, ExternalLink, SheetHeading } from '../../components/Sheet'
import { profile } from '../../data/profile'
import { research } from '../../data/research'

export function LattesSection() {
  return (
    <>
      <SheetHeading section="lattes" title="Lattes" subtitle="Currículo acadêmico na Plataforma Lattes (CNPq)" />
      <div className="mt-9 rounded-paper border border-section-ink/30 bg-section/40 p-5">
        <p className="font-serif text-2xl">{profile.name}</p>
        <p className="mt-2 max-w-2xl leading-relaxed">
          Formação, iniciação científica e produção acadêmica no currículo completo.
        </p>
        <ExternalLink href={profile.lattesUrl}>Abrir currículo Lattes</ExternalLink>
      </div>
      <Block title="Iniciação científica">
        <ul className="space-y-3">
          {research.map((item) => (
            <li key={item.id}>
              <p className="font-medium">{item.title}</p>
              <p className="text-sm text-ink-soft">
                {item.program} · {item.period}
              </p>
            </li>
          ))}
        </ul>
      </Block>
    </>
  )
}
