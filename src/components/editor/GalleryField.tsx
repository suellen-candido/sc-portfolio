import type { Session } from '../../lib/github'
import { ImageUpload } from './ImageUpload'
import { textButton } from './styles'

type Props = {
  session: Session
  folder: string
  id: string
  images: string[]
  onChange: (images: string[]) => void
}

export function GalleryField({ session, folder, id, images, onChange }: Props) {
  return (
    <div>
      <ImageUpload
        label="Adicionar imagem à galeria"
        session={session}
        folder={folder}
        id={id}
        onUploaded={(path) => onChange([...images, path])}
      />
      {images.map((image, index) => (
        <p key={image} className="flex items-center justify-between gap-2 text-sm">
          <span className="wrap-anywhere">{image}</span>
          <button
            type="button"
            className={textButton}
            aria-label={`Remover imagem ${index + 1}`}
            onClick={() => onChange(images.filter((i) => i !== image))}
          >
            Remover
          </button>
        </p>
      ))}
    </div>
  )
}
