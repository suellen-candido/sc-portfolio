/** Um arquivo JSON do repositório: login, leitura, rascunho na tela e publicação. */
import { useEffect, useState } from 'react'

import { login, logout, readJson, savedSession, writeFile, type Session } from '../../lib/github'
import { useTask } from './useTask'

type Options<T> = {
  path: string
  parse: (data: unknown) => T[]
  /** Recebe o rascunho para a prévia; null volta ao conteúdo publicado. */
  onPreview: (list: T[] | null) => void
}

export function useGitHubFile<T>({ path, parse, onPreview }: Options<T>) {
  const [session, setSession] = useState<Session | null>(null)
  const [list, setList] = useState<T[]>([])
  const [sha, setSha] = useState('')
  const [dirty, setDirty] = useState(false)
  const task = useTask()

  /** Sempre edita a versão atual do repositório, não a que veio no site publicado. */
  async function open(next: Session) {
    const file = await readJson(next, path)
    const loaded = parse(file.data)
    setSession(next)
    setList(loaded)
    setSha(file.sha)
    onPreview(loaded)
    task.setMessage('Conectada. Edite e depois clique em "Publicar no site".')
  }

  useEffect(() => {
    const saved = savedSession()
    if (saved) task.run(() => open(saved))
    return () => onPreview(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  return {
    ...task,
    session,
    list,
    dirty,
    update(next: T[]) {
      setList(next)
      onPreview(next)
      setDirty(true)
      task.setMessage('Alteração aplicada na prévia. Falta publicar.')
    },
    signIn: (repo: string, token: string) => task.run(async () => open(await login(repo, token))),
    signOut() {
      if (dirty && !window.confirm('Sair sem publicar as mudanças?')) return
      logout()
      setSession(null)
      setDirty(false)
      task.setMessage('')
      onPreview(null)
    },
    publish: () =>
      task.run(async () => {
        const content = new TextEncoder().encode(JSON.stringify(list, null, 2) + '\n')
        setSha(await writeFile(session!, path, content, `Atualiza ${path.split('/').pop()} pelo painel`, sha))
        setDirty(false)
        task.setMessage('Publicado. O site atualiza em alguns minutos, quando o GitHub terminar o build.')
      }),
  }
}
