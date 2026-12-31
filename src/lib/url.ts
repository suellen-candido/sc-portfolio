/** Só http(s): um arquivo importado não pode injetar "javascript:". */
export function safeUrl(value: string): string {
  try {
    const url = new URL(value.trim())
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : ''
  } catch {
    return ''
  }
}

/** Endereço externo, ou caminho relativo a um arquivo em public/. */
export function safeImage(value: string): string {
  const text = value.trim()
  if (!text) return ''
  if (/^[a-z][a-z0-9+.-]*:/i.test(text) || text.startsWith('//')) return safeUrl(text)
  return text.replace(/^\/+/, '')
}
