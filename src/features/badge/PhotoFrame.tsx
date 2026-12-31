import { useState } from 'react'

import { PaperClip } from '../../components/decor'

type Props = { src: string; alt: string; name: string }

/** Fotografia 3:4 presa por um clipe. Sem foto, ou se ela não carregar, mostra o espaço reservado. */
export function PhotoFrame({ src, alt, name }: Props) {
  const [failedSrc, setFailedSrc] = useState('')
  const hasPhoto = src !== '' && src !== failedSrc

  return (
    <div className="relative w-40 shrink-0 sm:w-full">
      <div className="aspect-3/4 rounded-paper border border-rule bg-sheet p-2 shadow-scrap">
        {hasPhoto ? (
          <img src={src} alt={alt} onError={() => setFailedSrc(src)} className="size-full rounded-[1px] object-cover" />
        ) : (
          <div className="flex size-full flex-col items-center justify-center rounded-[1px] bg-paper px-3 text-center">
            <span aria-hidden="true" className="font-serif text-6xl text-education-ink italic">
              {name
                .split(' ')
                .map((word) => word[0])
                .join('')}
            </span>
            <span className="mt-3 text-sm leading-snug text-ink-soft">Fotografia a adicionar</span>
          </div>
        )}
      </div>
      <PaperClip className="absolute -top-4 right-5 h-14 w-auto rotate-3" />
    </div>
  )
}
