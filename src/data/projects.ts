/**
 * PROJETOS. O conteúdo fica em projects.json, editável pelo site (?editar).
 * visible: false guarda um rascunho fora do site.
 */
import published from './projects.json'
import { safeImage, safeUrl } from '../lib/url'

export type Project = {
  id: string
  title: string
  kind: string
  role: string
  period: string
  status: string
  summary: string
  details: { label: string; items: string[] }[]
  technologies: string[]
  repoUrl: string
  demoUrl: string
  /** Capa escolhida por você: https://… ou covers/arquivo.png (em public/). Vazio = espaço reservado. */
  image: string
  /** Outras imagens do projeto, além da capa. */
  images: string[]
  visible: boolean
}

export function normalizeProjects(data: unknown): Project[] {
  if (!Array.isArray(data)) throw new Error('A lista de projetos está em formato inesperado.')
  return data.map((raw: Record<string, unknown>, index) => {
    const text = (key: string) => (typeof raw?.[key] === 'string' ? (raw[key] as string) : '')
    return {
      id: text('id') || `projeto-${index}`,
      title: text('title'),
      kind: text('kind'),
      role: text('role'),
      period: text('period'),
      status: text('status'),
      summary: text('summary'),
      details: Array.isArray(raw?.details) ? (raw.details as Project['details']) : [],
      technologies: Array.isArray(raw?.technologies) ? (raw.technologies as string[]).map(String) : [],
      repoUrl: safeUrl(text('repoUrl')),
      demoUrl: safeUrl(text('demoUrl')),
      image: safeImage(text('image')),
      images: Array.isArray(raw?.images)
        ? (raw.images as string[]).map((i) => safeImage(String(i))).filter(Boolean)
        : [],
      visible: raw?.visible !== false,
    }
  })
}

export const projects: Project[] = normalizeProjects(published)
