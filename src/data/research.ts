/**
 * PESQUISAS. O conteúdo é sigiloso: publique apenas o básico.
 * Tudo em research.json fica público no site e no repositório.
 */
import { safeImage, safeUrl } from '../lib/url'
import published from './research.json'

export type Research = {
  id: string
  title: string
  program: string
  period: string
  summary: string
  images: string[]
  url?: string
}

export function normalizeResearch(data: unknown): Research[] {
  if (!Array.isArray(data)) throw new Error('A lista de pesquisas está em formato inesperado.')
  return data.map((raw: Partial<Research>) => ({
    id: String(raw.id ?? ''),
    title: String(raw.title ?? ''),
    program: String(raw.program ?? ''),
    period: String(raw.period ?? ''),
    summary: String(raw.summary ?? ''),
    url: safeUrl(String(raw.url ?? '')),
    images: (raw.images ?? []).map((image) => safeImage(String(image))).filter(Boolean),
  }))
}

export const research = normalizeResearch(published)
