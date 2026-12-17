type Props = { tamanho?: number; titulo?: string }

// Logo "Fio": monograma LH em que a travessa do H é um fio de cabelo.
export function LogoFio({ tamanho = 56, titulo = 'Leide Hair' }: Props) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 52 52" role="img" aria-label={titulo}>
      <rect width="52" height="52" rx="14" fill="var(--cor-primaria)" />
      <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth="3.6">
        <path d="M9 9v33h11" />
        <path d="M27 9v33M43 9v33" />
        <path d="M24 27c5-4 9 3 14-1 3-2 6-3 10-1" strokeWidth="2.4" />
      </g>
    </svg>
  )
}
