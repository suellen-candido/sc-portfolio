import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

import { localPreviews } from '../../lib/previews'
import { safeImage } from '../../lib/url'

type Props = {
  src: string
  alt: string
  placeholder: string
  fit?: 'cover' | 'contain'
  className?: string
}

/** Uma imagem, ou o espaço reservado para ela. */
export function ImageSlot({ src, alt, placeholder, fit = 'cover', className = '' }: Props) {
  const [failed, setFailed] = useState('')
  const saved = safeImage(src)
  const image = localPreviews.get(saved) ?? saved

  return (
    <div
      className={`aspect-video overflow-hidden rounded-paper border border-section-ink/20 bg-section/30 ${className}`}
    >
      {image && image !== failed ? (
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(image)}
          className={`size-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-2 px-2 text-center text-section-ink">
          <ImageIcon aria-hidden="true" className="size-7" />
          <span className="text-sm">{placeholder}</span>
        </div>
      )}
    </div>
  )
}
