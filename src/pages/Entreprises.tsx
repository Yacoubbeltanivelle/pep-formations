import { Seo } from '@/components/Seo'
import {
  Button,
  Counter,
  GlassCard,
  Kicker,
  SectionPanel,
} from '@/components/ui'
import { temoignages } from '@/data/temoignages'
import { assetUrl } from '@/utils/assetUrl'

const SECTEURS = [
  'BTP',
  'Logistique',
  'Industrie',
  'Tertiaire',
  'Santé',
  'Commerce',
  'Collectivités',
  'Artisanat',
]

const LOGOS_FICTIFS = [
  'Hexa Logistique',
  'Atelier Rivoli',
  'Nova Services',
  'Électra Bâtiment',
  'Altitude Chantier',
  'Manufacture Horizon',
]

const temoignagesB2B = temoignages.filter((t) => t.entreprise)

export default function Entreprises() {
  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title="Formations pour entreprises"
        description="Formations sécurité au travail en intra ou inter-entreprises, construites avec vous. Devis sur-mesure (maquette de démonstration)."
      />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="entreprises-title"
        className="aurora-solaire relative isolate overflow-hidden border-b border-ink/20"
      >
        <div className="mx-auto grid w-[min(100%-3rem,1400px)] gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.7fr)] lg:items-end lg:py-28">
          <div>
            <Kicker>Entreprises &amp; collectivités</Kicker>
            <h1
              id="entreprises-title"
              aria-label="Formations sur-mesure pour vos équipes."
              className="display title-signal mt-7 text-[clamp(2.35rem,7vw,5.25rem)] leading-[0.9]"
            >
              Formations
              <br />
              sur-mesure
              <br />
              pour vos équipes.
            </h1>
            <p className="mt-7 max-w-xl font-grotesk text-ink/70">
              Interventions en intra, sur vos sites ou dans nos locaux. Chaque session est
              construite avec vous.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="orange" href="/contact">
                Demander un devis
              </Button>
              <Button variant="ink" href="/formations">
                Voir le catalogue
              </Button>
            </div>
          </div>

          <div className="cut overflow-hidden border border-ink/20">
            <img
              src={assetUrl('images/entreprises-hero.webp')}
              alt="Équipe en formation sécurité"
              width={1600}
              height={1065}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full object-cover max-h-80 lg:max-h-none lg:h-72"
            />
          </div>
        </div>
      </section>

      {/* ── Intra vs Inter ────────────────────────────────────────────── */}
      <section
        aria-labelledby="modalites-title"
        className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20"
      >
        <Kicker>Nos modalités</Kicker>
        <h2
          id="modalites-title"
          className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95]"
        >
          Intra ou inter-entreprises.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <GlassCard className="flex flex-col gap-4 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-full bg-violet/60"
              />
              <h3 className="font-grotesk text-xl font-extrabold">
                Formation en intra-entreprise
              </h3>
            </div>
            <p className="text-ink/70 leading-relaxed">
              Nous nous déplaçons dans vos locaux, adaptons le contenu à vos situations de travail
              réelles.
            </p>
            <ul className="flex flex-col gap-2 text-sm text-ink/70">
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 shrink-0 text-violet">
                  →
                </span>
                Contenu adapté à vos équipements et postes de travail
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 shrink-0 text-violet">
                  →
                </span>
                Dates choisies selon votre planning
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 shrink-0 text-violet">
                  →
                </span>
                Groupe dédié à vos collaborateurs
              </li>
            </ul>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-block h-3 w-3 shrink-0 rounded-full bg-turquoise/70"
              />
              <h3 className="font-grotesk text-xl font-extrabold">
                Formation inter-entreprises
              </h3>
            </div>
            <p className="text-ink/70 leading-relaxed">
              Regroupez vos salariés avec des professionnels d'autres structures. Sessions
              ouvertes, dates programmées.
            </p>
            <ul className="flex flex-col gap-2 text-sm text-ink/70">
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 shrink-0 text-turquoise">
                  →
                </span>
                Sessions au calendrier, inscriptions individuelles
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 shrink-0 text-turquoise">
                  →
                </span>
                Échanges enrichis par la mixité des secteurs
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1 shrink-0 text-turquoise">
                  →
                </span>
                Tarif à la place, repère indicatif pour 1 à 3 salariés
              </li>
            </ul>
          </GlassCard>
        </div>
      </section>

      {/* ── Processus 4 étapes ────────────────────────────────────────── */}
      <section
        aria-labelledby="processus-title"
        className="border-t border-b border-ink/15 bg-ivoire py-16 sm:py-20"
      >
        <div className="mx-auto w-[min(100%-3rem,1400px)]">
          <Kicker>Notre méthode</Kicker>
          <h2
            id="processus-title"
            className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95]"
          >
            En 4 étapes.
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                num: '1',
                titre: 'Prise de contact',
                desc: 'Vous nous décrivez votre contexte, vos effectifs et vos contraintes de planning.',
              },
              {
                num: '2',
                titre: 'Cadrage du besoin',
                desc: 'Nous définissons ensemble les objectifs, le niveau et le format adapté.',
              },
              {
                num: '3',
                titre: 'Session sur-mesure',
                desc: 'Le formateur anime la session en tenant compte de vos situations de travail réelles.',
              },
              {
                num: '4',
                titre: 'Suivi & attestation',
                desc: 'Remise d’une attestation et transmission d’un bilan prévues à titre illustratif (maquette).',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="cut border border-ink/20 bg-creme p-6 flex flex-col gap-3"
              >
                <span
                  aria-hidden="true"
                  className="display text-5xl font-extrabold leading-none text-violet/25"
                >
                  {step.num}
                </span>
                <h3 className="font-grotesk font-extrabold text-base">{step.titre}</h3>
                <p className="text-sm text-ink/65 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Secteurs desservis ────────────────────────────────────────── */}
      <section
        aria-labelledby="secteurs-title"
        className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20"
      >
        <Kicker>Secteurs d'intervention</Kicker>
        <h2
          id="secteurs-title"
          className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95]"
        >
          Vos secteurs.
        </h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {SECTEURS.map((secteur) => (
            <span
              key={secteur}
              className="cut-sm border border-ink/20 px-3 py-1.5 text-sm font-grotesk font-semibold text-ink/75"
            >
              {secteur}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink/60">(liste illustrative — maquette)</p>
      </section>

      {/* ── Logos clients fictifs ─────────────────────────────────────── */}
      <section
        aria-labelledby="clients-title"
        className="border-t border-ink/15 bg-ivoire py-16 sm:py-20"
      >
        <div className="mx-auto w-[min(100%-3rem,1400px)]">
          <Kicker>Ils nous font confiance</Kicker>
          <h2
            id="clients-title"
            className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95]"
          >
            Clients &amp; partenaires.
          </h2>

          <div
            role="note"
            className="cut-sm border border-orange/30 bg-orange/5 px-5 py-3 text-sm font-semibold text-orange-deep mt-8"
          >
            Logos clients illustratifs — entreprises entièrement fictives (maquette de
            démonstration).
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {LOGOS_FICTIFS.map((nom) => (
              <div
                key={nom}
                aria-label={`${nom} (entreprise fictive)`}
                className="cut border border-ink/15 bg-ivoire px-6 py-4 font-grotesk font-extrabold text-ink/60 text-sm flex items-center justify-center text-center min-h-16"
              >
                {nom}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Chiffres illustratifs ─────────────────────────────────────── */}
      <SectionPanel tone="ink">
        <div className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20">
          <Kicker dark>En chiffres</Kicker>
          <h2 className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95] text-creme">
            Notre impact.
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <span className="display text-[clamp(3rem,8vw,5rem)] leading-none text-turquoise">
                <Counter to={1250} suffix="+" />
              </span>
              <p className="font-grotesk font-extrabold text-creme">stagiaires formés</p>
              <p className="text-sm text-creme/60">(illustratif)</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="display text-[clamp(3rem,8vw,5rem)] leading-none text-turquoise">
                <Counter to={95} suffix="%" />
              </span>
              <p className="font-grotesk font-extrabold text-creme">de satisfaction</p>
              <p className="text-sm text-creme/60">(illustratif)</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="display text-[clamp(3rem,8vw,5rem)] leading-none text-turquoise">
                <Counter to={12} />
              </span>
              <p className="font-grotesk font-extrabold text-creme">formations au catalogue</p>
              <p className="text-sm text-creme/60">(indicatif)</p>
            </div>
          </div>

          <p className="mt-10 text-sm text-creme/60">
            Données fictives — maquette de démonstration.
          </p>
        </div>
      </SectionPanel>

      {/* ── Témoignages B2B ───────────────────────────────────────────── */}
      <section
        aria-labelledby="temoignages-title"
        className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20"
      >
        <Kicker>Retours terrain</Kicker>
        <h2
          id="temoignages-title"
          className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95]"
        >
          Ce qu'en disent les équipes.
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {temoignagesB2B.slice(0, 3).map((t) => (
            <figure
              key={t.id}
              className="cut border border-ink/25 bg-ivoire p-6 flex flex-col gap-4"
            >
              <blockquote className="text-sm leading-relaxed text-ink/75 flex-1">
                "{t.texte}"
              </blockquote>
              <figcaption className="border-t border-ink/10 pt-4">
                <p className="font-grotesk font-extrabold text-sm">{t.nom}</p>
                <p className="text-xs text-ink/65 mt-0.5">{t.role}</p>
                {t.entreprise && (
                  <p className="text-xs text-ink/60 mt-0.5">{t.entreprise}</p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink/60">(témoignages fictifs — maquette)</p>
      </section>

      {/* ── CTA final ─────────────────────────────────────────────────── */}
      <SectionPanel tone="violet">
        <div className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-24 text-center">
          <h2
            aria-label="Prêts à former vos équipes ?"
            className="display title-signal mx-auto w-fit text-left text-[clamp(2rem,5vw,4rem)] leading-[0.9] text-creme"
          >
            Prêts
            <br />à former
            <br />
            vos équipes ?
          </h2>
          <p className="mt-6 max-w-lg mx-auto font-grotesk text-creme/70">
            Contactez-nous pour définir ensemble le programme adapté à vos besoins. Délai de
            réponse visé : 48 h ouvrées (indicatif, maquette).
          </p>
          <div className="mt-8">
            <Button variant="orange" href="/contact" className="focus-visible:outline-creme">
              Demander un devis →
            </Button>
          </div>
        </div>
      </SectionPanel>
    </main>
  )
}
