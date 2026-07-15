import { SectionPanel, Counter, PulseLine } from '@/components/ui'
import { useReveal } from '@/motion/useReveal'

const stats = [
  { value: 1250, suffix: '+', label: 'stagiaires formés' },
  { value: 98, suffix: '%', label: 'de satisfaction' },
  { value: 48, suffix: 'h', label: 'de délai de réponse max.' },
]

export function StatsInk() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <SectionPanel tone="ink">
      <div ref={ref} className="relative z-10 mx-auto w-[min(100%-3rem,1400px)] py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-creme/50">
          La confiance se mesure
        </p>
        <div className="mt-10 grid gap-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-creme/25 pl-6">
              <p className="font-grotesk text-6xl font-extrabold lg:text-7xl">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-creme/60">{s.label}</p>
            </div>
          ))}
        </div>
        <PulseLine className="mt-14 w-44 text-orange" />
        <p className="mt-3 max-w-md text-xs text-creme/40">
          Chiffres illustratifs de la maquette — remplacés par les données réelles à la mise en ligne.
        </p>
      </div>
    </SectionPanel>
  )
}
