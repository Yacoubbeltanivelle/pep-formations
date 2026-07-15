import { SectionPanel, Button, PulseLine } from '@/components/ui'
import { useReveal } from '@/motion/useReveal'

export function CtaFinal() {
  const ref = useReveal<HTMLDivElement>()

  return (
    <SectionPanel tone="ink" className="aurora-dark">
      <div
        ref={ref}
        className="relative z-10 mx-auto flex w-[min(100%-3rem,1400px)] flex-col items-center py-24 text-center"
      >
        <PulseLine className="w-40 text-orange" />
        <h2
          aria-label="Votre prochaine session commence ici."
          className="display text-hero mt-8 max-w-4xl"
        >
          Votre prochaine session
          <br />
          commence ici.
        </h2>
        <p className="mt-6 max-w-lg text-creme/70">
          Un besoin, une équipe, une échéance réglementaire ? Délai de réponse visé : 24 à 48 h
          ouvrées (indicatif).
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/contact" variant="orange" className="focus-visible:outline-creme">
            Demander un devis
          </Button>
          <Button href="/sessions" variant="outline" className="text-creme">
            Voir le calendrier
          </Button>
        </div>
      </div>
    </SectionPanel>
  )
}
