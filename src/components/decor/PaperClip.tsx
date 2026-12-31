type Props = {
  /** Posição, tamanho e rotação. */
  className?: string
}

/** Clipe de arame, traço único. Prende um papel pela borda superior. */
export function PaperClip({ className = 'h-16 w-auto' }: Props) {
  return (
    <svg viewBox="0 0 28 70" fill="none" aria-hidden="true" className={`pointer-events-none ${className}`}>
      <path
        d="M9 22V50a5 5 0 0 0 10 0V14a8 8 0 0 0-16 0V54a11 11 0 0 0 22 0V24"
        stroke="var(--color-clip)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
