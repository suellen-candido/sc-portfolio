import { PaperClip } from '../../components/decor'
import { courses, experiences } from '../../data/experience'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { Block, Bullets, Pending, SheetHeading } from '../../components/Sheet'

export function EducationSection() {
  const titles = (category: string) =>
    experiences
      .filter((item) => item.category === category)
      .map((item) => (item.period ? `${item.title} (${item.period})` : item.title))
  const blocks: [string, string[], string][] = [
    ['Iniciação científica', titles('Iniciação científica'), ''],
    ['Projeto de extensão', titles('Projeto de extensão'), ''],
    ['Representação estudantil', titles('Representação estudantil'), ''],
    ['Atividades acadêmicas', titles('Experiência acadêmica'), ''],
    ['Projetos durante a graduação', projects.filter((p) => p.visible && p.id !== 'archive').map((p) => p.title), ''],
    ['Participação em eventos', titles('Evento'), ''],
    ['Disciplinas relevantes', courses, 'Disciplinas a informar'],
  ]

  return (
    <>
      <SheetHeading section="education" title="Education" subtitle="Ficha acadêmica" />
      <section
        aria-label="Graduação"
        className="relative mt-9 rounded-paper border border-section-ink/30 bg-section/40 p-5 pt-8 md:p-8"
      >
        <PaperClip className="absolute -top-6 right-5 h-16 w-auto" />
        <p className="text-sm font-medium text-section-ink">Graduação em andamento</p>
        <h2 className="mt-2 text-[1.75rem] leading-tight md:text-3xl">{profile.course}</h2>
        <p className="mt-3 font-medium">
          {profile.institution} ({profile.institutionShort}), campus {profile.campus}
        </p>
        <p className="mt-1">
          {profile.semester} · conclusão prevista para {profile.expectedGraduation}
        </p>
      </section>
      {blocks.map(([title, items, empty]) => (
        <Block key={title} title={title}>
          {items.length > 0 ? <Bullets items={items} /> : <Pending>{empty || 'A preencher'}</Pending>}
        </Block>
      ))}
    </>
  )
}
