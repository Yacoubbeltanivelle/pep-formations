import type { ReactNode } from 'react'
import { Bolt } from '@/components/ui/Bolt'

/** Repère de section : éclair orange + texte espacé uppercase, souligné d'un trait */
export function Kicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={[
        'inline-flex w-fit items-center gap-2.5 pb-2 border-b',
        'text-[0.72rem] font-semibold uppercase tracking-[0.22em]',
        dark ? 'border-creme/30 text-creme/80' : 'border-ink/30 text-ink/80',
      ].join(' ')}
    >
      <Bolt className="h-3 w-auto text-orange" />
      {children}
    </span>
  )
}
