import type { ReactNode } from 'react'

type BadgeTone = 'ink' | 'violet' | 'turquoise'

const toneClasses: Record<BadgeTone, string> = {
  ink: 'border-ink/30 text-ink',
  violet: 'border-violet/40 text-violet',
  turquoise: 'border-turquoise/50 text-[#177E74]',
}

/** Tag FA : rectangle outline 1px, uppercase, pas de radius */
export function Badge({ tone = 'ink', children }: { tone?: BadgeTone; children: ReactNode }) {
  return (
    <span
      className={[
        'inline-block border px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.08em]',
        toneClasses[tone],
      ].join(' ')}
    >
      {children}
    </span>
  )
}
