import { ImageGallery } from '../../components/images/ImageGallery'
import { ImageSlot } from '../../components/images/ImageSlot'
import { Bullets, Chips, ExternalLink, Pending } from '../../components/Sheet'
import type { Project } from '../../data/projects'
import { safeUrl } from '../../lib/url'

export function ProjectCard({ project }: { project: Project }) {
  const repoUrl = safeUrl(project.repoUrl)
  const demoUrl = safeUrl(project.demoUrl)

  return (
    <article
      aria-labelledby={`project-${project.id}`}
      className="mt-9 rounded-paper border border-rule p-4 shadow-scrap md:p-5"
    >
      {project.image && (
        <ImageSlot
          src={project.image}
          alt={`Capa do projeto ${project.title}`}
          placeholder="Capa a adicionar"
          className="md:aspect-[5/2]"
        />
      )}
      {project.status && (
        <p className="mt-4 inline-block rounded-full border border-section-ink/40 bg-section/40 px-3 py-0.5 text-sm font-medium text-section-ink">
          {project.status}
        </p>
      )}
      {project.kind && <p className="mt-3 text-sm font-medium text-section-ink">{project.kind}</p>}
      <h2 id={`project-${project.id}`} className="mt-1 text-2xl leading-tight md:text-3xl">
        {project.title}
      </h2>
      {(project.role || project.period) && (
        <p className="mt-1 font-medium">{[project.role, project.period].filter(Boolean).join(' · ')}</p>
      )}
      <p className="mt-3 max-w-2xl leading-relaxed">{project.summary || <Pending>Descrição em breve</Pending>}</p>
      {project.details.map((detail) => (
        <div key={detail.label} className="mt-4">
          <h3 className="mb-1 font-sans text-sm font-semibold text-section-ink">{detail.label}</h3>
          <Bullets items={detail.items} />
        </div>
      ))}
      <div className="mt-4">
        {project.technologies.length ? (
          <Chips items={project.technologies} label="Tecnologias e conceitos" />
        ) : null}
      </div>
      {project.images.length > 0 && <ImageGallery images={project.images} title={project.title} />}
      <div className="mt-3 flex flex-wrap items-center gap-x-6 border-t border-rule pt-2">
        {repoUrl && <ExternalLink href={repoUrl}>Repositório</ExternalLink>}
        {demoUrl && <ExternalLink href={demoUrl}>Ver página</ExternalLink>}
      </div>
    </article>
  )
}
