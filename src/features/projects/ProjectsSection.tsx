import { useState } from 'react'

import { SheetHeading } from '../../components/Sheet'
import { projects, type Project } from '../../data/projects'
import { isEditing } from '../../lib/editing'
import { ProjectCard } from './ProjectCard'
import { ProjectsEditor } from './ProjectsEditor'

export function ProjectsSection() {
  const [draft, setDraft] = useState<Project[] | null>(null)

  return (
    <>
      <SheetHeading section="projects" title="Projects" subtitle="Projetos em andamento e concluídos" />
      {isEditing && <ProjectsEditor onPreview={setDraft} />}
      {(draft ?? projects)
        .filter((project) => project.visible)
        .map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
    </>
  )
}
