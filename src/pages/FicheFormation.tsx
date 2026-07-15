import { useParams, Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Badge, Button, Accordion, FormationCard, Kicker } from '@/components/ui'
import { formations } from '@/data/formations'
import { sessions } from '@/data/sessions'
import NotFound from './NotFound'

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  const localDateAtNoon = new Date(year, month - 1, day, 12)

  return localDateAtNoon.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export default function FicheFormation() {
  const { slug } = useParams<{ slug: string }>()
  const formation = formations.find((f) => f.slug === slug)

  if (!formation) return <NotFound />

  const formationSessions = sessions
    .filter((s) => s.formationId === formation.id)
    .sort((a, b) => a.date.localeCompare(b.date))

  const relatedFormations = formations
    .filter((f) => f.theme === formation.theme && f.id !== formation.id)
    .slice(0, 3)

  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title={formation.titre}
        description={formation.accroche}
      />

      {/* ── Breadcrumb ─────────────────────────────────── */}
      <nav
        aria-label="Fil d'ariane"
        className="border-b border-ink/10 bg-ivoire"
      >
        <ol className="mx-auto flex w-[min(100%-3rem,1400px)] flex-wrap items-center gap-1.5 py-3 text-sm text-ink/60">
          <li>
            <Link to="/" className="transition-colors hover:text-orange-deep focus-visible:text-orange-deep">
              Accueil
            </Link>
          </li>
          <li aria-hidden="true" className="select-none">·</li>
          <li>
            <Link
              to="/formations"
              className="transition-colors hover:text-orange-deep focus-visible:text-orange-deep"
            >
              Formations
            </Link>
          </li>
          <li aria-hidden="true" className="select-none">·</li>
          <li aria-current="page" className="font-semibold text-ink truncate max-w-[20ch] sm:max-w-none">
            {formation.titre}
          </li>
        </ol>
      </nav>

      {/* ── Hero ───────────────────────────────────────── */}
      <section
        aria-labelledby="fiche-titre"
        className="aurora-solaire relative isolate overflow-hidden border-b border-ink/15"
      >
        <div className="relative z-10 mx-auto grid w-[min(100%-3rem,1400px)] gap-10 py-14 sm:py-18 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:py-20">
          {/* Image */}
          <div className="cut aspect-[16/10] max-h-[420px] overflow-hidden border border-ink/25">
            <img
              src={formation.image}
              alt={formation.imageAlt}
              width={1600}
              height={1000}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Infos */}
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="ink">{formation.theme}</Badge>
              {formation.modalites.map((m) => (
                <Badge key={m} tone="violet">{m}</Badge>
              ))}
              {formation.publics.map((p) => (
                <Badge key={p} tone="turquoise">{p}</Badge>
              ))}
            </div>

            <h1
              id="fiche-titre"
              className="display title-signal mt-6 max-w-[16ch] text-[clamp(1.75rem,5vw,3.5rem)] leading-[0.92]"
            >
              {formation.titre}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
              {formation.accroche}
            </p>

            <p className="mt-4 text-sm text-ink/60">
              <span aria-hidden="true">⏱ </span>
              {formation.duree}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button
                variant="orange"
                href={`/contact?formation=${formation.slug}`}
                ariaLabel={`Demander un devis pour la formation ${formation.titre}`}
              >
                Demander un devis
              </Button>
            </div>

            <p className="mt-4 text-xs text-ink/60">
              {formation.tarifIndicatif}
            </p>
          </div>
        </div>
      </section>

      {/* ── Corps du contenu ────────────────────────────── */}
      <div className="mx-auto w-[min(100%-3rem,1400px)] py-14 sm:py-18">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,2fr)_minmax(280px,0.9fr)] lg:gap-16">

          {/* Colonne principale */}
          <div className="space-y-12">

            {/* Objectifs */}
            <section aria-labelledby="section-objectifs">
              <h2
                id="section-objectifs"
                className="font-grotesk text-xl font-extrabold"
              >
                Objectifs pédagogiques
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/80">
                {formation.objectifs.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </section>

            {/* Programme */}
            <section aria-labelledby="section-programme">
              <h2
                id="section-programme"
                className="font-grotesk text-xl font-extrabold"
              >
                Programme
              </h2>
              <div className="mt-4">
                <Accordion items={formation.programme} />
              </div>
            </section>

            {/* Modalités pédagogiques */}
            <section aria-labelledby="section-modalites-ped">
              <h2
                id="section-modalites-ped"
                className="font-grotesk text-xl font-extrabold"
              >
                Modalités pédagogiques
              </h2>
              <p className="mt-4 max-w-prose leading-relaxed text-ink/80">
                {formation.modalitesPedagogiques}
              </p>
            </section>

            {/* Évaluation */}
            <section aria-labelledby="section-evaluation">
              <h2
                id="section-evaluation"
                className="font-grotesk text-xl font-extrabold"
              >
                Évaluation
              </h2>
              <p className="mt-4 max-w-prose leading-relaxed text-ink/80">
                {formation.evaluation}
              </p>
              <p className="mt-2 text-xs text-ink/60">
                (démo / illustratif — données fictives à titre de maquette)
              </p>
            </section>

            {/* Livrables */}
            <section aria-labelledby="section-livrables">
              <h2
                id="section-livrables"
                className="font-grotesk text-xl font-extrabold"
              >
                Livrables
              </h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-ink/80">
                {formation.livrables.map((livrable, i) => (
                  <li key={i}>{livrable}</li>
                ))}
              </ul>
            </section>

          </div>

          {/* Colonne latérale */}
          <aside aria-label="Informations pratiques" className="space-y-8">

            {/* Prérequis */}
            <section
              aria-labelledby="section-prerequis"
              className="cut border border-ink/25 bg-ivoire p-6"
            >
              <h2
                id="section-prerequis"
                className="font-grotesk text-base font-extrabold uppercase tracking-[0.08em]"
              >
                Prérequis
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {formation.prerequis}
              </p>
            </section>

            {/* Public visé */}
            <section
              aria-labelledby="section-public"
              className="cut border border-ink/25 bg-ivoire p-6"
            >
              <h2
                id="section-public"
                className="font-grotesk text-base font-extrabold uppercase tracking-[0.08em]"
              >
                Public visé
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {formation.public}
              </p>
            </section>

            {/* Tarif */}
            <section
              aria-labelledby="section-tarif"
              className="cut border border-ink/25 bg-ivoire p-6"
            >
              <h2
                id="section-tarif"
                className="font-grotesk text-base font-extrabold uppercase tracking-[0.08em]"
              >
                Tarif indicatif
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {formation.tarifIndicatif}
              </p>
              <p className="mt-2 text-xs text-ink/60">
                Prix indicatifs — contactez-nous pour un devis personnalisé.
              </p>
            </section>

            {/* Accessibilité PSH */}
            <section
              aria-labelledby="section-psh"
              className="cut border border-ink/25 bg-ivoire p-6"
            >
              <h2
                id="section-psh"
                className="font-grotesk text-base font-extrabold uppercase tracking-[0.08em]"
              >
                Accessibilité & handicap
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/75">
                {formation.accessibilitePSH}
              </p>
            </section>

          </aside>
        </div>
      </div>

      {/* ── Sessions ────────────────────────────────────── */}
      <section
        aria-labelledby="sessions-titre"
        className="border-t border-ink/15 bg-ivoire py-14 sm:py-18"
      >
        <div className="mx-auto w-[min(100%-3rem,1400px)]">
          <Kicker>Calendrier</Kicker>
          <h2
            id="sessions-titre"
            className="display title-signal mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-[0.95]"
          >
            Sessions de cette formation.
          </h2>

          {formationSessions.length === 0 ? (
            <div className="cut mt-9 border border-ink/25 bg-creme px-6 py-10 sm:px-10">
              <p className="font-grotesk text-lg font-extrabold">
                Aucune session programmée pour le moment.
              </p>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/65">
                Contactez-nous pour planifier une session inter-entreprises ou une action intra.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-block font-semibold text-orange-deep underline-offset-4 transition-colors hover:underline"
              >
                Demandez une date →
              </Link>
            </div>
          ) : (
            <ul className="mt-9 divide-y divide-ink/10 border border-ink/20 cut bg-creme" aria-label="Sessions disponibles">
              {formationSessions.map((s) => (
                <li
                  key={s.id}
                  className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 sm:flex-nowrap"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                    <span className="font-grotesk font-extrabold text-base capitalize">
                      {formatDate(s.date)}
                    </span>
                    <span className="text-sm text-ink/60">{s.lieu}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <Badge tone="turquoise">
                      {s.placesRestantes} place{s.placesRestantes > 1 ? 's' : ''} restante{s.placesRestantes > 1 ? 's' : ''}
                    </Badge>
                    <Link
                      to={`/contact?formation=${formation.slug}&date=${s.date}`}
                      className="font-semibold text-orange-deep underline-offset-4 transition-colors hover:underline"
                      aria-label={`Pré-réserver la session du ${formatDate(s.date)} à ${s.lieu}`}
                    >
                      Pré-réserver →
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-5 text-xs text-ink/60">
            Sessions et disponibilités fictives — maquette de démonstration.
          </p>
        </div>
      </section>

      {/* ── Formations proches ──────────────────────────── */}
      {relatedFormations.length > 0 && (
        <section
          aria-labelledby="related-titre"
          className="border-t border-ink/15 py-14 sm:py-18"
        >
          <div className="mx-auto w-[min(100%-3rem,1400px)]">
            <Kicker>Dans la même thématique</Kicker>
            <h2
              id="related-titre"
              className="display title-signal mt-5 text-[clamp(1.75rem,4vw,2.75rem)] leading-[0.95]"
            >
              Formations proches.
            </h2>
            <div className="mt-9 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {relatedFormations.map((f, index) => (
                <FormationCard key={f.id} formation={f} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
