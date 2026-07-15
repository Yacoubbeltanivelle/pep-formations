import { Nav } from '@/components/home/Nav'
import { Hero } from '@/components/home/Hero'
import { FormationsPhares } from '@/components/home/FormationsPhares'
import { StatsInk } from '@/components/home/StatsInk'
import { EntreprisesViolet } from '@/components/home/EntreprisesViolet'
import { SessionsTeaser } from '@/components/home/SessionsTeaser'
import { Temoignage } from '@/components/home/Temoignage'
import { CtaFinal } from '@/components/home/CtaFinal'
import { Footer } from '@/components/home/Footer'
import { Marquee } from '@/components/ui'

export default function Home() {
  return (
    <div className="grain">
      <Nav />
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
      <Footer />
    </div>
  )
}
