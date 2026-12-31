/** Acesso à API oficial do GitHub. O token só é enviado para api.github.com. */
const API = 'https://api.github.com'
const TOKEN = 'suellens-archive:github-token'

export type Session = { repo: string; token: string }

async function call(path: string, token?: string, init: RequestInit = {}) {
  const response = await fetch(API + path, {
    ...init,
    cache: 'no-store',
    headers: { Accept: 'application/vnd.github+json', ...(token && { Authorization: `Bearer ${token}` }) },
  })
  if (response.ok) return response.json()
  const reasons: Record<number, string> = {
    401: 'Token inválido ou expirado.',
    403: 'Sem permissão, ou limite de consultas do GitHub atingido.',
    404: 'Repositório ou arquivo não encontrado (confira também o acesso do token).',
    409: 'O arquivo mudou no GitHub. Recarregue a página e tente de novo.',
  }
  throw new Error(reasons[response.status] ?? `O GitHub respondeu com erro ${response.status}.`)
}

/** Em usuario.github.io/repositorio dá para adivinhar o repositório. */
export function guessRepo() {
  const { hostname, pathname } = window.location
  if (!hostname.endsWith('.github.io')) return ''
  const user = hostname.split('.')[0]
  const first = pathname.split('/').filter(Boolean)[0]
  return `${user}/${first && first !== 'pages' ? first : hostname}`
}

export async function login(repo: string, token: string): Promise<Session> {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) throw new Error('Informe o repositório como usuario/nome.')
  const data = await call(`/repos/${repo}`, token)
  if (!data.permissions?.push) throw new Error('Essa conta não pode escrever neste repositório.')
  try {
    sessionStorage.setItem(TOKEN, JSON.stringify({ repo, token }))
  } catch {
    /* vale só enquanto a página estiver aberta */
  }
  return { repo, token }
}

export function savedSession(): Session | null {
  try {
    return JSON.parse(sessionStorage.getItem(TOKEN) ?? 'null')
  } catch {
    return null
  }
}

export function logout() {
  try {
    sessionStorage.removeItem(TOKEN)
  } catch {
    /* nada a limpar */
  }
}

function toBase64(bytes: Uint8Array) {
  let binary = ''
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(binary)
}

export async function readJson({ repo, token }: Session, path: string): Promise<{ data: unknown; sha: string }> {
  const file = await call(`/repos/${repo}/contents/${path}`, token)
  const bytes = Uint8Array.from(atob(file.content.replace(/\s/g, '')), (c) => c.charCodeAt(0))
  return { data: JSON.parse(new TextDecoder().decode(bytes)), sha: file.sha }
}

/** Cria um commit. Sem sha, o arquivo precisa ser novo. Devolve o novo sha. */
export async function writeFile(
  { repo, token }: Session,
  path: string,
  content: Uint8Array,
  message: string,
  sha?: string,
): Promise<string> {
  const result = await call(`/repos/${repo}/contents/${path}`, token, {
    method: 'PUT',
    body: JSON.stringify({ message, content: toBase64(content), sha }),
  })
  return result.content.sha
}

/** Descrição, linguagens e página de um repositório público (ou acessível pelo token). */
export async function repoInfo(url: string, token?: string) {
  const match = url.match(/^https?:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/)
  if (!match) throw new Error('Use o endereço do repositório: https://github.com/usuario/nome')
  const path = `/repos/${match[1]}/${match[2]}`
  const [data, languages] = await Promise.all([call(path, token), call(`${path}/languages`, token)])
  return {
    name: String(data.name),
    description: String(data.description ?? ''),
    homepage: String(data.homepage ?? ''),
    technologies: Object.keys(languages),
  }
}
