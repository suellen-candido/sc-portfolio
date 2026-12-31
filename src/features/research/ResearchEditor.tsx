import { EditorPanel } from '../../components/editor/EditorPanel'
import { GalleryField } from '../../components/editor/GalleryField'
import { useGitHubFile } from '../../components/editor/useGitHubFile'
import { normalizeResearch, type Research } from '../../data/research'

/** Só imagens: os textos das pesquisas ficam curtos, em research.json. */
export function ResearchEditor({ onPreview }: { onPreview: (list: Research[] | null) => void }) {
  const file = useGitHubFile({ path: 'src/data/research.json', parse: normalizeResearch, onPreview })

  return (
    <EditorPanel label="Painel de pesquisas" file={file}>
      <p className="mt-2 text-sm font-medium">
        Antes de enviar uma imagem, confirme que ela pode ser pública: nada de dados, gráficos ou diagramas sigilosos.
      </p>
      {file.session &&
        file.list.map((item) => (
          <div key={item.id} className="mt-4 border-t border-rule pt-3">
            <p className="font-serif text-lg">{item.title}</p>
            <GalleryField
              session={file.session!}
              folder="research"
              id={item.id}
              images={item.images}
              onChange={(images) =>
                file.update(file.list.map((other) => (other.id === item.id ? { ...other, images } : other)))
              }
            />
          </div>
        ))}
    </EditorPanel>
  )
}
