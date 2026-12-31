import type React from 'react'
import { useState } from 'react'

import { GalleryField } from '../../components/editor/GalleryField'
import { ImageUpload } from '../../components/editor/ImageUpload'
import { inputClass, primaryButton, textButton } from '../../components/editor/styles'
import { useTask } from '../../components/editor/useTask'
import type { Project } from '../../data/projects'
import { repoInfo, type Session } from '../../lib/github'
import { safeUrl } from '../../lib/url'

type Props = {
  project: Project
  session: Session
  onSave: (project: Project) => void
  onCancel: () => void
}

type TextKey = 'title' | 'status' | 'period' | 'kind' | 'role' | 'repoUrl' | 'demoUrl' | 'image'

export function ProjectForm({ project, session, onSave, onCancel }: Props) {
  const [form, setForm] = useState(project)
  const [technologies, setTechnologies] = useState(project.technologies.join(', '))
  const { busy, message, setMessage, run } = useTask()
  const set = <K extends keyof Project>(key: K, value: Project[K]) =>
    setForm((current) => ({ ...current, [key]: value }))

  /** Preenche só o que estiver vazio. */
  const fillFromGitHub = () =>
    run(async () => {
      const info = await repoInfo(form.repoUrl.trim(), session.token)
      setForm((c) => ({
        ...c,
        title: c.title || info.name,
        summary: c.summary || info.description,
        demoUrl: c.demoUrl || safeUrl(info.homepage),
      }))
      setTechnologies((current) => current || info.technologies.join(', '))
      setMessage('Campos vazios preenchidos com os dados do GitHub. Revise antes de aplicar.')
    })

  function submit(event: React.FormEvent) {
    event.preventDefault()
    if ([form.repoUrl, form.demoUrl].some((url) => url.trim() && !safeUrl(url)))
      return setMessage('Os links precisam começar com https://.')
    onSave({
      ...form,
      technologies: technologies
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    })
  }

  const field = (key: TextKey, label: string) => (
    <label className="text-sm">
      {label}
      <input
        className={inputClass}
        value={form[key]}
        required={key === 'title'}
        onChange={(e) => set(key, e.target.value)}
      />
    </label>
  )

  return (
    <form onSubmit={submit} className="mt-4 grid gap-3 border-t border-rule pt-4">
      {field('repoUrl', 'Link do repositório no GitHub')}
      <button
        type="button"
        className={`${textButton} justify-self-start`}
        disabled={busy || !form.repoUrl}
        onClick={fillFromGitHub}
      >
        Buscar dados do GitHub
      </button>
      {field('title', 'Nome')}
      {field('status', 'Situação (vazio para não mostrar)')}
      {field('period', 'Período')}
      {field('kind', 'Tipo de projeto')}
      {field('role', 'Meu papel')}
      <label className="text-sm">
        Descrição
        <textarea
          className={inputClass}
          rows={4}
          value={form.summary}
          onChange={(e) => set('summary', e.target.value)}
        />
      </label>
      <label className="text-sm">
        Tecnologias (separadas por vírgula)
        <input className={inputClass} value={technologies} onChange={(e) => setTechnologies(e.target.value)} />
      </label>
      {field('demoUrl', 'Link da página publicada')}
      <ImageUpload
        label="Capa (PNG, JPG ou WebP, até 2 MB)"
        session={session}
        folder="covers"
        id={form.id}
        onUploaded={(path) => set('image', path)}
      />
      {form.image && (
        <button type="button" className={`${textButton} justify-self-start`} onClick={() => set('image', '')}>
          Remover capa
        </button>
      )}
      {field('image', 'Ou cole o endereço de uma imagem (https://)')}
      <GalleryField
        session={session}
        folder="projects"
        id={form.id}
        images={form.images}
        onChange={(images) => set('images', images)}
      />
      <label className="flex min-h-11 items-center gap-2 text-sm font-medium">
        <input type="checkbox" checked={form.visible} onChange={(e) => set('visible', e.target.checked)} />
        Mostrar no site
      </label>
      <p role="status" className="text-sm font-medium">
        {message}
      </p>
      <div className="flex gap-2">
        <button type="submit" className={primaryButton} disabled={busy}>
          Aplicar na prévia
        </button>
        <button type="button" className={textButton} onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}
