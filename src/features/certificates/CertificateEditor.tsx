/** Edição local (?editar). O rascunho fica neste navegador; publicar = exportar e substituir certificates.json. */
import type React from 'react'
import { useEffect, useRef, useState } from 'react'

import {
  isDuplicate,
  merge,
  newId,
  normalize,
  normalizeList,
  parseImport,
  publishedCertificates,
  type Certificate,
} from '../../data/certificates'

const KEY = 'suellens-archive:certificates-draft'

function load(): Certificate[] {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved) return normalizeList(JSON.parse(saved))
  } catch {
    /* sem armazenamento: começa do publicado */
  }
  return publishedCertificates
}

export function useCertificateDraft() {
  const [list, setList] = useState<Certificate[]>(load)
  function save(next: Certificate[]) {
    setList(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      window.alert('Não foi possível salvar neste navegador. Exporte o JSON antes de sair.')
    }
  }
  return {
    list,
    save,
    remove: (id: string) => save(list.filter((item) => item.id !== id)),
    reset() {
      try {
        localStorage.removeItem(KEY)
      } catch {
        /* nada a limpar */
      }
      setList(publishedCertificates)
    },
  }
}

const FIELDS: [keyof Certificate, string][] = [
  ['name', 'Nome'],
  ['issuer', 'Instituição'],
  ['kind', 'Tipo (certificação, curso, trilha)'],
  ['category', 'Categoria'],
  ['issued', 'Emissão (AAAA-MM)'],
  ['expires', 'Expiração (AAAA-MM)'],
  ['credentialId', 'Identificador'],
  ['url', 'Link de validação (https://)'],
  ['image', 'Imagem (https:// ou certificates/arquivo.png)'],
  ['skills', 'Competências (separadas por vírgula)'],
]

type Draft = ReturnType<typeof useCertificateDraft>

export function CertificateEditor({
  draft,
  selected,
  onSelect,
}: {
  draft: Draft
  selected: Certificate | null
  onSelect: (c: Certificate | null) => void
}) {
  const [message, setMessage] = useState('')
  const form = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (selected) form.current?.scrollIntoView({ block: 'start' })
  }, [selected])

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const element = event.currentTarget
    const values = Object.fromEntries(new FormData(element)) as Record<string, string>
    const item = normalize({ ...values, id: selected?.id ?? newId() })
    if (!item) return setMessage('Informe o nome.')
    if (values.url.trim() && !item.url) return setMessage('O link precisa começar com https:// ou http://.')
    if (draft.list.some((other) => other.id !== item.id && isDuplicate(other, item)))
      return setMessage('Já existe um registro igual.')
    draft.save(selected ? draft.list.map((other) => (other.id === item.id ? item : other)) : [...draft.list, item])
    setMessage(selected ? 'Registro atualizado.' : 'Registro adicionado.')
    element.reset()
    onSelect(null)
  }

  async function importFile(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const file = input.files?.[0]
    if (!file) return
    try {
      const incoming = parseImport(file.name, await file.text())
      const result = merge(draft.list, incoming)
      draft.save(result.list)
      setMessage(`${result.added} adicionado(s), ${result.duplicates} já existente(s).`)
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Falha ao importar.')
    }
    input.value = ''
  }

  function exportJson() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(
      new Blob([JSON.stringify(draft.list, null, 2) + '\n'], { type: 'application/json' }),
    )
    link.download = 'certificates.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }

  return (
    <section aria-label="Modo de edição" className="mt-7 rounded-paper border border-dashed border-section-ink/60 p-4">
      <p className="text-sm leading-relaxed">
        <strong>Modo de edição.</strong> As mudanças ficam só neste navegador. Para publicar, exporte o JSON, substitua{' '}
        <code>src/data/certificates.json</code> e envie ao repositório.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-medium">
        <label className="flex flex-col gap-1">
          Importar JSON ou CSV
          <input type="file" accept=".json,.csv" onChange={importFile} className="min-h-11 max-w-full" />
        </label>
        <button type="button" onClick={exportJson} className="min-h-11 rounded-paper bg-ink px-4 text-sheet">
          Exportar JSON
        </button>
        <button
          type="button"
          onClick={() => window.confirm('Descartar o rascunho e voltar ao publicado?') && draft.reset()}
          className="min-h-11 px-3 underline"
        >
          Descartar rascunho
        </button>
      </div>
      <p role="status" className="mt-2 text-sm font-medium">
        {message}
      </p>
      <form ref={form} key={selected?.id ?? 'new'} onSubmit={submit} className="mt-3 grid gap-3 sm:grid-cols-2">
        <p className="font-serif text-xl sm:col-span-2">{selected ? 'Editar registro' : 'Novo registro'}</p>
        {FIELDS.map(([key, label]) => (
          <label key={key} className="flex flex-col gap-1 text-sm">
            {label}
            <input
              name={key}
              required={key === 'name'}
              defaultValue={selected ? ([] as string[]).concat(selected[key]).join(', ') : ''}
              className="min-h-11 rounded-paper border border-rule bg-sheet px-3"
            />
          </label>
        ))}
        <div className="flex gap-3 sm:col-span-2">
          <button type="submit" className="min-h-11 rounded-paper bg-ink px-5 text-sm font-medium text-sheet">
            {selected ? 'Salvar' : 'Adicionar'}
          </button>
          {selected && (
            <button type="button" onClick={() => onSelect(null)} className="min-h-11 px-3 text-sm underline">
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  )
}
