import type React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'quiet'
}

/** Botão de navegação. "solid" para a ação principal da tela, "quiet" para voltar e apoiar. */
export function ArchiveButton({ variant = 'solid', className = '', ...rest }: Props) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-paper px-5 text-[0.9375rem] font-medium transition-[background-color,transform] duration-150 ease-paper active:scale-[0.98] motion-reduce:transition-none ${VARIANTS[variant]} ${className}`}
      {...rest}
    />
  )
}

const VARIANTS = {
  solid: 'bg-ink text-sheet shadow-scrap hover:bg-ink/90',
  quiet: 'text-ink hover:bg-paper-deep',
}
