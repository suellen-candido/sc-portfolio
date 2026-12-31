/** Moldura dos painéis: pede login e, depois, oferece publicar e sair. */
import type React from 'react'

import { guessRepo } from '../../lib/github'
import { editorBox, inputClass, primaryButton, textButton } from './styles'
import type { useGitHubFile } from './useGitHubFile'

type Props<T> = {
  label: string
  file: ReturnType<typeof useGitHubFile<T>>
  actions?: React.ReactNode
  children: React.ReactNode
}

export function EditorPanel<T>({ label, file, actions, children }: Props<T>) {
  const status = (
    <p role="status" className="mt-2 text-sm font-medium">
      {file.message}
    </p>
  )

  if (!file.session) {
    return (
      <form
        aria-label="Entrar para editar"
        className={`${editorBox} grid gap-3`}
        onSubmit={(event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          file.signIn(String(data.get('repo')).trim(), String(data.get('token')).trim())
        }}
      >
        <p className="font-serif text-xl">Entrar para editar</p>
        <label className="text-sm">
          Repositório (usuario/nome)
          <input name="repo" required defaultValue={guessRepo()} className={inputClass} />
        </label>
        <label className="text-sm">
          Token de acesso do GitHub
          <input name="token" type="password" required autoComplete="off" className={inputClass} />
        </label>
        <p className="text-sm text-ink-soft">
          Use um token “fine-grained” limitado a este repositório, com permissão Contents: Read and write. Ele fica só
          nesta aba.
        </p>
        <button type="submit" disabled={file.busy} className={`${primaryButton} justify-self-start`}>
          Entrar
        </button>
        {status}
      </form>
    )
  }

  return (
    <section aria-label={label} className={editorBox}>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={primaryButton} disabled={file.busy || !file.dirty} onClick={file.publish}>
          Publicar no site
        </button>
        {actions}
        <button type="button" className={textButton} onClick={file.signOut}>
          Sair
        </button>
      </div>
      {status}
      {children}
    </section>
  )
}
