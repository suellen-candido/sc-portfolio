import { ArrowUpRight } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'

type Props = { url: string }

/** QR Code e link gerados do mesmo endereço. Sem endereço válido, avisa que está pendente. */
export function LinkedInCode({ url }: Props) {
  const profileUrl = parseLinkedIn(url)

  return (
    <div className="flex items-center gap-5 lg:flex-col lg:items-start lg:gap-4">
      {profileUrl ? (
        <QRCodeSVG
          value={profileUrl.href}
          title="QR Code para o perfil no LinkedIn"
          size={148}
          level="M"
          marginSize={4}
          fgColor="#35292e"
          bgColor="#ffffff"
          className="size-32 shrink-0 rounded-paper border border-rule lg:size-37"
        />
      ) : (
        <div className="flex size-32 shrink-0 items-center justify-center rounded-paper border border-dashed border-ink-soft/60 px-3 text-center text-sm leading-snug text-ink-soft lg:size-37">
          QR Code pendente
        </div>
      )}
      <div className="min-w-0">
        <p className="font-serif text-xl">LinkedIn</p>
        {profileUrl ? (
          <a
            href={profileUrl.href}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-block py-1 text-sm font-medium wrap-anywhere underline decoration-ink-soft/50 underline-offset-4 transition-colors duration-150 hover:decoration-ink"
          >
            {displayPath(profileUrl)}
            <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5" />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        ) : (
          <p className="mt-1 text-sm leading-snug text-ink-soft">
            {url ? 'Endereço inválido' : 'Endereço a adicionar'}
          </p>
        )}
      </div>
    </div>
  )
}

/** Aceita o endereço com ou sem https://, e apenas do próprio LinkedIn. */
function parseLinkedIn(value: string): URL | null {
  const text = value.trim()
  if (!text) return null
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`)
    const isLinkedIn = url.hostname === 'linkedin.com' || url.hostname.endsWith('.linkedin.com')
    return isLinkedIn && url.pathname.length > 1 ? url : null
  } catch {
    return null
  }
}

function displayPath(url: URL) {
  try {
    return decodeURIComponent(url.pathname).replace(/^\/|\/$/g, '')
  } catch {
    return url.pathname
  }
}
