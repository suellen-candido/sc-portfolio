import { useState } from 'react'

import { levels, skillGroups, type Level } from '../../data/skills'
import { Block, SheetHeading } from '../../components/Sheet'

export function TechnologiesSection() {
  const [filter, setFilter] = useState<Level | ''>('')
  const groups = skillGroups
    .map((group) => ({ ...group, skills: group.skills.filter((skill) => !filter || skill.level === filter) }))
    .filter((group) => group.skills.length > 0)

  return (
    <>
      <SheetHeading
        section="technologies"
        title="Technologies"
        subtitle="Competências com o contexto de onde vêm, sem porcentagens"
      />
      <div role="group" aria-label="Filtrar por tipo de experiência" className="mt-7 flex flex-wrap gap-2">
        {(
          [['', 'Todas'], ...Object.entries(levels).map(([id, level]) => [id, level.label])] as [Level | '', string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            title={id ? levels[id].hint : undefined}
            onClick={() => setFilter(id)}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium ${filter === id ? 'border-section-ink bg-section text-section-ink' : 'border-rule'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-ink-soft">
        {filter ? levels[filter].hint : 'Itens sem rótulo ainda não têm nível declarado.'}
      </p>
      {groups.map((group) => (
        <Block key={group.title} title={group.title}>
          {group.note && <p className="mb-3 max-w-2xl text-sm leading-relaxed">{group.note}</p>}
          <ul className="skills grid gap-2 sm:grid-cols-2">
            {group.skills.map((skill) => (
              <li key={skill.name} className="depth rounded-paper border border-rule px-3 py-2.5">
                <p className="leading-snug font-medium">{skill.name}</p>
                {skill.level && (
                  <p className="mt-1 inline-block rounded-paper bg-section/40 px-1.5 text-xs font-medium text-section-ink">
                    {levels[skill.level].label}
                  </p>
                )}
                {skill.context && <p className="mt-1 text-sm text-ink-soft">{skill.context}</p>}
              </li>
            ))}
          </ul>
        </Block>
      ))}
    </>
  )
}
