import type { ReactNode } from 'react'

type PanelTone = 'ink' | 'violet' | 'creme'

const toneClasses: Record<PanelTone, string> = {
  ink: 'bg-ink text-creme grain grain-strong',
  violet: 'bg-gradient-to-br from-violet to-violet-deep text-[#F6F1FA] grain grain-strong',
  creme: 'bg-creme text-ink grain',
}

/** Panneau de section FA : angles droits, le sombre devient un chapitre (pas une carte) */
export function SectionPanel({
  tone = 'creme',
  className = '',
  children,
}: {
  tone?: PanelTone
  className?: string
  children: ReactNode
}) {
  return (
    <section className={['overflow-hidden', toneClasses[tone], className].join(' ')}>
      {children}
    </section>
  )
}
