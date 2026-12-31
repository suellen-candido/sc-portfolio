/** Envia uma imagem para public/<pasta>/ no repositório. */
import { writeFile, type Session } from '../../lib/github'
import { localPreviews } from '../../lib/previews'
import { inputClass } from './styles'
import { useTask } from './useTask'

const EXTENSIONS: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }

type Props = {
  label: string
  session: Session
  folder: string
  id: string
  onUploaded: (path: string) => void
}

export function ImageUpload({ label, session, folder, id, onUploaded }: Props) {
  const { busy, message, setMessage, run } = useTask()

  function upload(input: HTMLInputElement) {
    const file = input.files?.[0]
    if (!file) return
    run(async () => {
      const extension = EXTENSIONS[file.type]
      if (!extension || file.size > 2_000_000) throw new Error('Use PNG, JPG ou WebP de até 2 MB.')
      const path = `${folder}/${id}-${Date.now().toString(36)}.${extension}`
      await writeFile(
        session,
        `public/${path}`,
        new Uint8Array(await file.arrayBuffer()),
        'Adiciona imagem pelo painel',
      )
      localPreviews.set(path, URL.createObjectURL(file))
      onUploaded(path)
      input.value = ''
      setMessage('Imagem enviada. Falta aplicar e publicar.')
    })
  }

  return (
    <div>
      <label className="text-sm">
        {label}
        <input
          type="file"
          accept={Object.keys(EXTENSIONS).join()}
          disabled={busy}
          onChange={(e) => upload(e.target)}
          className={inputClass}
        />
      </label>
      <p role="status" className="text-sm font-medium">
        {message}
      </p>
    </div>
  )
}
