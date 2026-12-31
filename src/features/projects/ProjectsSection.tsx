import { useState } from 'react'

import { SheetHeading } from '../../components/Sheet'
import { projects, type Project } from '../../data/projects'
import { isEditing } from '../../lib/editing'
import { ProjectCard } from './ProjectCard'
import { ProjectsEditor } from './ProjectsEditor'

export function ProjectsSection() {
  const [draft, setDraft] = useState<Project[] | null>(null)
  const [openId, setOpenId] = useState('')

  return (
    <>
      <SheetHeading section="projects" title="Projects" subtitle="Projetos em andamento e concluídos" />
      {isEditing && <ProjectsEditor onPreview={setDraft} />}
      <div className="@container mt-10">
        <div className="grid grid-cols-1 gap-x-5 gap-y-8 @xl:grid-cols-2">
          {(draft ?? projects)
            .filter((project) => project.visible)
            .map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                open={openId === project.id}
                onToggle={() => setOpenId((current) => (current === project.id ? '' : project.id))}
              />
            ))}
        </div>
      </div>
    </>
  )
}
