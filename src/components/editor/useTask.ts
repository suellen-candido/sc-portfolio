import { useState } from 'react'

/** Executa uma ação demorada, guardando o estado de espera e a mensagem para a tela. */
export function useTask() {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  async function run(task: () => Promise<void>) {
    setBusy(true)
    setMessage('Aguarde…')
    try {
      await task()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Algo deu errado.')
    }
    setBusy(false)
  }

  return { busy, message, setMessage, run }
}
