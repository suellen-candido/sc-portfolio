import { ImageSlot } from './ImageSlot'

/** Imagens de um projeto ou pesquisa. */
type Props = { images: string[]; title: string; minSlots?: number }

export function ImageGallery({ images, title, minSlots = 0 }: Props) {
  const slots = Array.from({ length: Math.max(images.length, minSlots) }, (_, index) => images[index] ?? '')
  return (
    <ul aria-label={`Imagens de ${title}`} className={`mt-4 grid gap-3 ${slots.length > 1 ? 'sm:grid-cols-2' : ''}`}>
      {slots.map((src, index) => (
        <li key={src || index}>
          <ImageSlot src={src} alt={`${title}, imagem ${index + 1}`} placeholder="Imagem a adicionar" fit="contain" />
        </li>
      ))}
    </ul>
  )
}
