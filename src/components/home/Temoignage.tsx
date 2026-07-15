import { useReveal } from '@/motion/useReveal'
import { assetUrl } from '@/utils/assetUrl'

export function Temoignage() {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className="mx-auto grid w-[min(100%-3rem,1200px)] items-center gap-10 border-y border-ink/20 py-16 md:grid-cols-[auto_1fr]"
      aria-label="Témoignage"
    >
      <img
        src={assetUrl('images/portrait-stagiaire.webp')}
        alt=""
        loading="lazy"
        decoding="async"
        className="cut h-40 w-40 border border-ink/25 object-cover md:h-52 md:w-52"
      />
      <blockquote>
        <p className="font-grotesk text-2xl font-extrabold leading-snug md:text-3xl">
          « Une journée dense, concrète, sans blabla. Toute l'équipe est repartie en sachant
          exactement quoi faire face à un départ de feu. »
        </p>
        <footer className="mt-5 text-sm text-ink/60">
          <strong className="text-ink">Karim B.</strong> — Responsable HSE, secteur logistique
          <span className="ml-2 text-ink/60">(témoignage illustratif de la maquette)</span>
        </footer>
      </blockquote>
    </section>
  )
}
