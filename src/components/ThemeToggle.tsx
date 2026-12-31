import { useState } from 'react'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'

const KEY = 'suellens-archive:theme'

/** O tema inicial é aplicado por um script no <head>, para a tela não piscar. */
export function ThemeToggle({ className = '' }: { className?: string }) {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  function toggle() {
    const next = dark ? 'light' : 'dark'
    const apply = () => {
      flushSync(() => setDark(!dark))
      document.documentElement.dataset.theme = next
    }
    // Navegadores sem View Transitions (ou com menos movimento) trocam direto.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce && 'startViewTransition' in document) document.startViewTransition(apply)
    else apply()
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* navegação privada: a escolha vale só nesta visita */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Tema escuro"
      title={dark ? 'Usar tema claro' : 'Usar tema escuro'}
      className={`inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-rule bg-sheet text-ink transition-transform duration-200 ease-paper active:scale-90 motion-reduce:transition-none ${className}`}
    >
      <span key={String(dark)} className="theme-icon">
        {dark ? <Sun aria-hidden="true" className="size-5" /> : <Moon aria-hidden="true" className="size-5" />}
      </span>
    </button>
  )
}
