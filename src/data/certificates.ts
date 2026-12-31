/**
 * Regras das certificações: normalização, duplicatas, importação (JSON/CSV).
 * Os registros publicados ficam em certificates.json.
 */
import { safeImage, safeUrl } from '../lib/url'
import published from './certificates.json'

export type Certificate = {
  id: string
  name: string
  issuer: string
  /** Certificação, curso, trilha de aprendizagem… */
  kind: string
  category: string
  /** AAAA-MM ou AAAA-MM-DD */
  issued: string
  expires: string
  credentialId: string
  url: string
  /** https://… ou caminho relativo a um arquivo em public/ */
  image: string
  skills: string[]
}

export const publishedCertificates: Certificate[] = normalizeList(published)

const fold = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()

const MONTHS: Record<string, string> = {
  jan: '01',
  feb: '02',
  fev: '02',
  mar: '03',
  apr: '04',
  abr: '04',
  may: '05',
  mai: '05',
  jun: '06',
  jul: '07',
  aug: '08',
  ago: '08',
  sep: '09',
  set: '09',
  oct: '10',
  out: '10',
  nov: '11',
  dec: '12',
  dez: '12',
}

/** "Nov 2024", "11/2024", "04/11/2024" → formato ISO. O que não reconhecer fica como veio. */
export function normalizeDate(value: string): string {
  const text = value.trim()
  let m = text.match(/^([a-zç]{3})[a-zç]*\.?(?: de)? (\d{4})$/i)
  if (m && MONTHS[m[1].toLowerCase()]) return `${m[2]}-${MONTHS[m[1].toLowerCase()]}`
  m = text.match(/^(?:(\d{1,2})\/)?(\d{1,2})\/(\d{4})$/)
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}${m[1] ? `-${m[1].padStart(2, '0')}` : ''}`
  return text
}

export function formatDate(value: string): string {
  const m = value.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/)
  if (!m || +m[2] < 1 || +m[2] > 12) return value
  const date = new Date(+m[1], +m[2] - 1, m[3] ? +m[3] : 1)
  return date.toLocaleDateString('pt-BR', { day: m[3] ? 'numeric' : undefined, month: 'short', year: 'numeric' })
}

let counter = 0
export const newId = () => `cert-${Date.now().toString(36)}-${(counter++).toString(36)}`

export function normalize(raw: Record<string, unknown>): Certificate | null {
  const text = (key: string) =>
    typeof raw[key] === 'string' || typeof raw[key] === 'number' ? String(raw[key]).trim() : ''
  const name = text('name')
  if (!name) return null
  const skills = Array.isArray(raw.skills) ? raw.skills.map(String) : text('skills').split(/[;|,]/)
  return {
    id: text('id') || newId(),
    name,
    issuer: text('issuer'),
    kind: text('kind'),
    category: text('category'),
    issued: normalizeDate(text('issued')),
    expires: normalizeDate(text('expires')),
    credentialId: text('credentialId'),
    url: safeUrl(text('url')),
    image: safeImage(text('image')),
    skills: skills.map((s) => s.trim()).filter(Boolean),
  }
}

export function normalizeList(data: unknown): Certificate[] {
  if (!Array.isArray(data)) return []
  return data
    .map((item) => (item && typeof item === 'object' ? normalize(item as Record<string, unknown>) : null))
    .filter((item): item is Certificate => item !== null)
}

export function isDuplicate(a: Certificate, b: Certificate): boolean {
  if (a.id === b.id) return true
  if (a.credentialId && b.credentialId)
    return fold(a.credentialId) === fold(b.credentialId) && fold(a.issuer) === fold(b.issuer)
  if (a.url && a.url === b.url) return fold(a.name) === fold(b.name)
  // Sem identificador: mesmo nome, e instituição igual ou ainda em branco em um deles.
  return fold(a.name) === fold(b.name) && (!a.issuer || !b.issuer || fold(a.issuer) === fold(b.issuer))
}

/** Junta registros. Um repetido só preenche campos vazios; nunca apaga o que já existe. */
export function merge(current: Certificate[], incoming: Certificate[]) {
  const list = [...current]
  let added = 0
  let duplicates = 0
  for (const item of incoming) {
    const index = list.findIndex((existing) => isDuplicate(existing, item))
    if (index === -1) {
      list.push(item)
      added++
      continue
    }
    duplicates++
    const target = { ...list[index] } as Record<string, unknown>
    for (const [key, value] of Object.entries(item)) {
      const empty = Array.isArray(target[key]) ? (target[key] as unknown[]).length === 0 : !target[key]
      if (empty) target[key] = value
    }
    list[index] = target as Certificate
  }
  return { list, added, duplicates }
}

/** Cabeçalhos aceitos, incluindo os do Certifications.csv da exportação do LinkedIn. */
const HEADERS: Record<string, keyof Certificate> = {
  name: 'name',
  nome: 'name',
  issuer: 'issuer',
  authority: 'issuer',
  instituicao: 'issuer',
  kind: 'kind',
  tipo: 'kind',
  category: 'category',
  categoria: 'category',
  issued: 'issued',
  'started on': 'issued',
  emissao: 'issued',
  'data de emissao': 'issued',
  expires: 'expires',
  'finished on': 'expires',
  expiracao: 'expires',
  'data de expiracao': 'expires',
  credentialid: 'credentialId',
  'license number': 'credentialId',
  identificador: 'credentialId',
  url: 'url',
  link: 'url',
  image: 'image',
  imagem: 'image',
  skills: 'skills',
  competencias: 'skills',
}

export function parseCsv(source: string): Certificate[] {
  const text = source.replace(/^\uFEFF/, '')
  const header = text.split(/\r?\n/, 1)[0]
  const delimiter = header.split(';').length > header.split(',').length ? ';' : ','
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"'
        i++
      } else if (char === '"') quoted = false
      else cell += char
    } else if (char === '"' && cell === '') quoted = true
    else if (char === delimiter) {
      row.push(cell)
      cell = ''
    } else if (char === '\n') {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else if (char !== '\r') cell += char
  }
  if (cell || row.length) rows.push([...row, cell])
  const [first, ...body] = rows
  if (!first) return []
  const keys = first.map((h) => HEADERS[fold(h)])
  if (!keys.includes('name')) throw new Error('O CSV precisa de uma coluna "Name" ou "Nome".')
  return normalizeList(
    body.map((cells) => Object.fromEntries(keys.flatMap((key, i) => (key ? [[key, cells[i] ?? '']] : [])))),
  )
}

export function parseImport(fileName: string, content: string): Certificate[] {
  if (/\.csv$/i.test(fileName)) return parseCsv(content)
  let data: unknown
  try {
    data = JSON.parse(content.replace(/^\uFEFF/, ''))
  } catch {
    throw new Error('O arquivo não é um JSON válido.')
  }
  if (!Array.isArray(data)) throw new Error('O JSON precisa ser uma lista de certificações.')
  return normalizeList(data)
}
