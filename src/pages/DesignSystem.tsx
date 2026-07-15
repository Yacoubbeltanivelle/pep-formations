import { useState } from 'react'
import {
  Button,
  Badge,
  Kicker,
  Card,
  SectionPanel,
  LogoPep,
  PulseLine,
  Marquee,
  Counter,
} from '@/components/ui'
import { useReveal } from '@/motion/useReveal'
import { formations } from '@/data/formations'
import { Seo } from '@/components/Seo'

const swatches = [
  { name: 'Crème', hex: '#F4EFE7', usage: 'Fond principal', text: '#171320' },
  { name: 'Ivoire', hex: '#FFFDF8', usage: 'Cartes, surfaces', text: '#171320' },
  { name: 'Ink', hex: '#171320', usage: 'Chapitres sombres', text: '#F4EFE7' },
  { name: 'Violet', hex: '#5B2E91', usage: 'Identité, B2B', text: '#fff' },
  { name: 'Violet deep', hex: '#3D1D66', usage: 'Dégradés', text: '#fff' },
  { name: 'Orange', hex: '#EC520B', usage: 'Action uniquement', text: '#171320' },
  { name: 'Pêche', hex: '#FF9D5C', usage: 'Accents sur sombre', text: '#4A2200' },
  { name: 'Turquoise', hex: '#2EC4B6', usage: 'Données actives', text: '#06322E' },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <h2 className="display text-section title-signal mb-10">{title}</h2>
      {children}
    </section>
  )
}

function RevealDemo() {
  const [key, setKey] = useState(0)
  return (
    <div className="flex flex-col items-start gap-4">
      <RevealDemoInner key={key} />
      <button
        type="button"
        onClick={() => setKey((k) => k + 1)}
        className="cursor-pointer text-sm font-semibold text-violet underline underline-offset-4"
      >
        ↻ Rejouer l'animation
      </button>
    </div>
  )
}

function RevealDemoInner() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div ref={ref} className="display title-signal text-5xl">
      La sécurité
      <br />
      se prépare.
    </div>
  )
}

export default function DesignSystem() {
  const phare = formations[0]

  return (
    <main className="grain min-h-screen pb-24">
      <Seo
        title="Design system PEP Impulse"
        description="Vitrine des composants et règles visuelles de la maquette PEP Formations."
        noIndex
      />
      {/* En-tête */}
      <header className="aurora-solaire relative overflow-hidden border-b border-ink/20 px-6 pt-14 pb-12">
        <div className="relative z-10 mx-auto max-w-6xl">
          <LogoPep />
          <h1 className="display text-hero mt-8 max-w-5xl">
            Design system
            <span className="title-signal mt-3 block">PEP Impulse</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink/70">
            Direction validée <strong>TA-FA-M2</strong> — Montserrat ExtraBold, angles francs, titres
            monochromes à barre-repère, coin coupé signature, crème solaire + grain.
          </p>
        </div>
      </header>

      {/* 1. Couleurs */}
      <Section title="01 · Couleurs">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {swatches.map((s) => (
            <div
              key={s.hex}
              className="cut-sm border border-ink/15 p-5"
              style={{ background: s.hex, color: s.text }}
            >
              <p className="font-grotesk text-lg font-extrabold">{s.name}</p>
              <p className="text-sm opacity-80">{s.hex}</p>
              <p className="mt-3 text-xs opacity-70">{s.usage}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink/60">
          Règle M2 : jamais deux couleurs dans une phrase — l'accent vient de la composition.
        </p>
      </Section>

      {/* 2. Typographie */}
      <Section title="02 · Typographie">
        <div className="space-y-10">
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-ink/60">
              Hero — Montserrat ExtraBold · monochrome · barre-repère M2
            </p>
            <p className="display text-hero">
              Former des réflexes.
              <span className="title-signal mt-3 block">Pas des slogans.</span>
            </p>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-ink/60">
              Titre de section — Montserrat ExtraBold + barre
            </p>
            <p className="display text-section title-signal">La sécurité se prépare.</p>
          </div>
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-ink/60">
              Titraille — Cabinet Grotesk Extrabold
            </p>
            <p className="font-grotesk text-2xl font-extrabold">
              Équipier de première intervention incendie
            </p>
          </div>
          <div className="max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-widest text-ink/60">
              Corps — General Sans · 1rem / 1.6
            </p>
            <p className="leading-relaxed text-ink/80">
              Des formations sécurité au travail claires, conformes et énergisantes — pour
              les entreprises comme pour les particuliers, partout en France. Les durées et
              recyclages sont indicatifs, confirmés selon votre contexte.
            </p>
          </div>
        </div>
      </Section>

      {/* 3. Boutons */}
      <Section title="03 · Boutons — coin coupé + point qui s'étire">
        <div className="flex flex-wrap items-center gap-4">
          <Button href="/contact" variant="orange">Demander un devis</Button>
          <Button href="/formations" variant="ink">Explorer le catalogue</Button>
          <Button href="/sessions" variant="outline">Voir les sessions</Button>
        </div>
      </Section>

      {/* 4. Tags & kickers */}
      <Section title="04 · Tags & repères">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex flex-wrap gap-2">
            <Badge>Incendie</Badge>
            <Badge tone="violet">Inter / Intra</Badge>
            <Badge tone="turquoise">4 places restantes</Badge>
          </div>
          <Kicker>Organisme de formation — Sécurité au travail</Kicker>
        </div>
      </Section>

      {/* 5. Carte formation avec photo */}
      <Section title="05 · Carte formation">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="cut border border-ink/25 bg-ivoire">
            <div className="relative h-56 overflow-hidden">
              <img
                src={phare.image}
                alt={phare.imageAlt}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="p-7">
              <div className="mb-3 flex gap-2">
                <Badge>{phare.theme}</Badge>
                <Badge tone="violet">{phare.modalites.join(' / ')}</Badge>
              </div>
              <h3 className="font-grotesk text-xl font-extrabold">{phare.titre}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{phare.accroche}</p>
              <div className="mt-5 flex items-center justify-between border-t border-ink/15 pt-4 text-sm">
                <span>⏱ {phare.duree}</span>
                <span className="font-semibold text-orange-deep">Voir la fiche →</span>
              </div>
            </div>
          </article>

          <SectionPanel tone="ink" className="flex flex-col justify-between p-9">
            <p className="text-sm font-semibold uppercase tracking-widest text-creme/50">
              Le sombre est un chapitre, pas une carte
            </p>
            <div className="mt-8 flex flex-wrap gap-12">
              <div>
                <p className="font-grotesk text-6xl font-extrabold">
                  <Counter to={1250} suffix="+" />
                </p>
                <p className="mt-1 text-sm text-creme/60">stagiaires formés</p>
              </div>
              <div>
                <p className="font-grotesk text-6xl font-extrabold">
                  <Counter to={98} suffix="%" />
                </p>
                <p className="mt-1 text-sm text-creme/60">de satisfaction</p>
              </div>
            </div>
            <PulseLine className="mt-8 w-40 text-orange" />
          </SectionPanel>
        </div>
      </Section>

      {/* 6. Marquee */}
      <Section title="06 · Marquee">
        <div className="border-y border-ink/20 py-5">
          <Marquee
            items={['Incendie', 'Secourisme SST', 'Gestes & postures', 'Habilitations', 'Évacuation']}
          />
        </div>
      </Section>

      {/* 7. Reveal A3 */}
      <Section title="07 · Reveal blur cinématique">
        <RevealDemo />
      </Section>

      {/* 8. Calendrier à points */}
      <Section title="08 · Calendrier — le rond n'apparaît que lorsqu'il informe">
        <Card className="max-w-md">
          <p className="font-grotesk text-lg font-extrabold">Octobre 2026</p>
          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-sm">
            {[6, 7, 8, 9, 10, 13, 14].map((d, i) => (
              <span
                key={d}
                className={[
                  'flex aspect-square flex-col items-center justify-center gap-0.5',
                   i === 3 ? 'bg-orange font-semibold text-ink' : '',
                ].join(' ')}
              >
                {d}
                {[1, 3, 5].includes(i) && (
                  <i
                    className={[
                      'block h-1.5 w-1.5 rounded-full',
                       i === 3 ? 'bg-ink' : 'bg-turquoise',
                    ].join(' ')}
                  />
                )}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-ink/60">
            Point turquoise = session disponible · orange = jour sélectionné
          </p>
        </Card>
      </Section>
    </main>
  )
}
