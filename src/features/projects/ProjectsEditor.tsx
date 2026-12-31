import { useState } from 'react'

import { EditorPanel } from '../../components/editor/EditorPanel'
import { textButton } from '../../components/editor/styles'
import { useGitHubFile } from '../../components/editor/useGitHubFile'
import { normalizeProjects, type Project } from '../../data/projects'
import { ProjectForm } from './ProjectForm'

const emptyProject = (): Project => ({
  id: `projeto-${Date.now().toString(36)}`,
  title: '',
  kind: '',
  role: '',
  period: '',
  status: 'Em desenvolvimento...',
  summary: '',
  details: [],
  technologies: [],
  repoUrl: '',
  demoUrl: '',
  image: '',
  images: [],
  visible: true,
})

export function ProjectsEditor({ onPreview }: { onPreview: (list: Project[] | null) => void }) {
  const file = useGitHubFile({ path: 'src/data/projects.json', parse: normalizeProjects, onPreview })
  const [selected, setSelected] = useState<Project | null>(null)
  const { list, update } = file

  function move(index: number, step: number) {
    const next = [...list]
    ;[next[index], next[index + step]] = [next[index + step], next[index]]
    update(next)
  }

  function save(project: Project) {
    const exists = list.some((item) => item.id === project.id)
    update(exists ? list.map((item) => (item.id === project.id ? project : item)) : [...list, project])
    setSelected(null)
  }

  return (
    <EditorPanel
      label="Painel de projetos"
      file={file}
      actions={
        <button type="button" className={textButton} onClick={() => setSelected(emptyProject())}>
          Novo projeto
        </button>
      }
    >
      <ul className="mt-2 divide-y divide-rule">
        {list.map((project, index) => (
          <li key={project.id} className="flex flex-wrap items-center gap-1 py-1">
            <span className="mr-auto font-medium">
              {project.title}
              {!project.visible && <span className="font-normal text-ink-soft"> (oculto)</span>}
            </span>
            <button
              type="button"
              className={textButton}
              disabled={index === 0}
              aria-label={`Subir ${project.title}`}
              onClick={() => move(index, -1)}
            >
              ↑
            </button>
            <button
              type="button"
              className={textButton}
              disabled={index === list.length - 1}
              aria-label={`Descer ${project.title}`}
              onClick={() => move(index, 1)}
            >
              ↓
            </button>
            <button
              type="button"
              className={textButton}
              aria-label={`Editar ${project.title}`}
              onClick={() => setSelected(project)}
            >
              Editar
            </button>
            <button
              type="button"
              className={textButton}
              aria-label={`Remover ${project.title}`}
              onClick={() =>
                window.confirm(`Remover "${project.title}"?`) && update(list.filter((item) => item.id !== project.id))
              }
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
      {selected && file.session && (
        <ProjectForm
          key={selected.id}
          project={selected}
          session={file.session}
          onSave={save}
          onCancel={() => setSelected(null)}
        />
      )}
    </EditorPanel>
  )
}
