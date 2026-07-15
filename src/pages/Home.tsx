import { Seo } from '@/components/Seo'
import { Hero } from '@/components/home/Hero'
import { FormationsPhares } from '@/components/home/FormationsPhares'
import { StatsInk } from '@/components/home/StatsInk'
import { EntreprisesViolet } from '@/components/home/EntreprisesViolet'
import { SessionsTeaser } from '@/components/home/SessionsTeaser'
import { Temoignage } from '@/components/home/Temoignage'
import { CtaFinal } from '@/components/home/CtaFinal'
import { Marquee } from '@/components/ui'

export default function Home() {
  return (
    <div className="grain">
      <Seo
        title="Formations sécurité au travail"
        description="Organisme de formation sécurité au travail pour entreprises et particuliers, partout en France (maquette de démonstration)."
      />
      <main>
        <Hero />
        <div className="border-b border-ink/20 py-5" aria-hidden="true">
          <Marquee
            items={[
              'Incendie',
              'Secourisme SST',
              'Gestes & postures',
              'Habilitations électriques',
              'Évacuation',
            ]}
          />
        </div>
        <FormationsPhares />
        <StatsInk />
        <EntreprisesViolet />
        <SessionsTeaser />
        <Temoignage />
        <CtaFinal />
      </main>
    </div>
  )
}
