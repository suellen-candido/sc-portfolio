type Props = {
  /** Posição e tamanho. A cor vem de text-*, por exemplo "text-section-ink". */
  className?: string
  outline?: boolean
}

/** Estrela de quatro pontas. Um ou dois por tela bastam. */
export function Sparkle({ className = 'size-4', outline = false }: Props) {
  return (
    <svg
      viewBox="-1 -1 26 26"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      fill={outline ? 'none' : 'currentColor'}
      stroke={outline ? 'currentColor' : 'none'}
      strokeWidth="1.4"
      strokeLinejoin="round"
    >
      <path d="M12 0C12.8 7.6 16.4 11.2 24 12C16.4 12.8 12.8 16.4 12 24C11.2 16.4 7.6 12.8 0 12C7.6 11.2 11.2 7.6 12 0Z" />
    </svg>
  )
}
