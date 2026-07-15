export function Bolt({ className = 'h-[1em] w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M15.5 0 L3 17.5 H9.5 L7 32 L21 13.5 H13.8 Z" />
    </svg>
  )
}

/** Onde « impulsion » PEP — sépare les chapitres, signature de marque */
export function PulseLine({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 48" fill="none" aria-hidden="true">
      <path
        d="M2 26h54l10-10 12 25 18-39 18 37 12-23 11 10h81"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

/** Logo « P⚡P Formations » — version texte légère fidèle au logo officiel */
export function LogoPep({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-0.5 font-display font-extrabold leading-none select-none">
      <span className="text-violet text-[1.5em]">P</span>
      <Bolt className="h-[1.15em] w-auto text-orange" />
      <span className="text-violet text-[1.5em]">P</span>
      {!compact && (
        <span className="ml-2 text-[0.62em] font-bold tracking-[0.18em] text-ink/80 uppercase">
          Formations
        </span>
      )}
    </span>
  )
}
