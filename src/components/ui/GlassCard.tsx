import type { ReactNode } from 'react'

/**
 * Carte FA « sharp editorial » : fond ivoire/blanc, bordure 1px, coin coupé.
 * `dark` : version pour panneaux sombres (fond translucide léger, bordure claire).
 * (Nom historique conservé — le style glass B3 a été remplacé par FA.)
 */
export function GlassCard({
  dark = false,
  className = '',
  children,
}: {
  dark?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={[
        'cut p-7',
        dark
          ? 'bg-white/8 border border-creme/25 text-creme'
          : 'bg-ivoire border border-ink/25',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}

export { GlassCard as Card }
