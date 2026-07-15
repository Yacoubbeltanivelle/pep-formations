import { SectionPanel, Button, Kicker, GlassCard } from '@/components/ui'
import { useReveal } from '@/motion/useReveal'
import { assetUrl } from '@/utils/assetUrl'

const livrables = [
  'Analyse de vos risques et de vos obligations',
  'Programme adapté à vos postes de travail',
  'Attestations et documents de fin de formation',
  'Bilan et recommandations de recyclage',
]

export function EntreprisesViolet() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <SectionPanel tone="violet">
      <div
        ref={ref}
        className="relative z-10 mx-auto grid w-[min(100%-3rem,1400px)] items-center gap-12 py-20 lg:grid-cols-2"
      >
        <div>
          <Kicker dark>Entreprises — Intra & Inter</Kicker>
          <h2
            aria-label="Vos équipes, formées chez vous."
            className="display text-section mt-6 border-l-[10px] border-current pl-5"
          >
            Vos équipes,
            <br />
            formées chez vous.
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-white/80">
            Nous intervenons dans vos locaux partout en France, ou en sessions inter-entreprises
            près de chez vous. Délai de réponse visé : 24 à 48 h ouvrées (indicatif).
          </p>
          <ul className="mt-8 space-y-3">
            {livrables.map((l) => (
              <li key={l} className="flex items-start gap-3 text-sm text-white/85">
                <span aria-hidden="true" className="mt-1.5 block h-1.5 w-1.5 bg-peche" />
                {l}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <Button href="/contact" variant="orange" className="focus-visible:outline-creme">
              Demander un devis entreprise
            </Button>
          </div>
        </div>

        <div className="relative">
          <img
            src={assetUrl('images/salle-formation.webp')}
            alt="Formateur animant une session devant des stagiaires adultes"
            width={1600}
            height={1068}
            loading="lazy"
            decoding="async"
            className="cut w-full border border-white/25 object-cover"
          />
          <GlassCard dark className="mt-5 max-w-sm">
            <p className="font-grotesk text-lg font-extrabold">
              Intra adapté dès 4 personnes (indicatif)
            </p>
            <p className="mt-1 text-sm text-white/75">
              Le formateur vient à vous avec le matériel pédagogique complet.
            </p>
          </GlassCard>
        </div>
      </div>
    </SectionPanel>
  )
}
