import { useDeferredValue, useMemo, useState } from 'react'
import { Seo } from '@/components/Seo'
import { FormationCard, Kicker } from '@/components/ui'
import { formations } from '@/data/formations'
import type { Modalite, Public, Theme } from '@/data/types'

const THEMES: Theme[] = [
  'Incendie',
  'Secourisme',
  'Gestes & postures',
  'Habilitations',
  'Travail en hauteur',
  'Prévention des risques',
]

const PUBLICS: Public[] = ['B2B', 'B2C']
const MODALITES: Modalite[] = ['Inter', 'Intra']

function toggleItem<T>(items: T[], item: T) {
  return items.includes(item) ? items.filter((current) => current !== item) : [...items, item]
}

function normalizeText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr-FR')
}

function filterButtonClasses(active: boolean) {
  return [
    'cut-sm min-h-11 border px-3.5 py-2 text-left text-sm font-semibold',
    'transition-colors duration-200',
    active
      ? 'border-ink bg-ink text-creme'
      : 'border-ink/25 bg-creme/40 text-ink hover:border-orange-deep hover:text-orange-deep',
  ].join(' ')
}

export default function Catalogue() {
  const [query, setQuery] = useState('')
  const [themes, setThemes] = useState<Theme[]>([])
  const [publics, setPublics] = useState<Public[]>([])
  const [modalites, setModalites] = useState<Modalite[]>([])
  const deferredQuery = useDeferredValue(query)

  const results = useMemo(() => {
    const normalizedQuery = normalizeText(deferredQuery.trim())

    return formations.filter((formation) => {
      const searchableContent = normalizeText(
        [formation.titre, formation.theme, formation.accroche].join(' '),
      )
      const matchesQuery =
        normalizedQuery.length === 0 || searchableContent.includes(normalizedQuery)
      const matchesTheme = themes.length === 0 || themes.includes(formation.theme)
      const matchesPublic =
        publics.length === 0 || publics.some((publicCible) => formation.publics.includes(publicCible))
      const matchesModalite =
        modalites.length === 0 ||
        modalites.some((modalite) => formation.modalites.includes(modalite))

      return matchesQuery && matchesTheme && matchesPublic && matchesModalite
    })
  }, [deferredQuery, modalites, publics, themes])

  const hasActiveFilters =
    query.trim().length > 0 || themes.length > 0 || publics.length > 0 || modalites.length > 0

  const resetFilters = () => {
    setQuery('')
    setThemes([])
    setPublics([])
    setModalites([])
  }

  const resultLabel = `${results.length} formation${results.length === 1 ? '' : 's'}`

  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title="Catalogue des formations"
        description="Explorez les formations en sécurité au travail PEP Formations et filtrez-les par thématique, public et modalité (maquette de démonstration)."
      />

      <section
        aria-labelledby="catalogue-title"
        className="aurora-solaire relative isolate overflow-hidden border-b border-ink/20"
      >
        <div className="relative z-10 mx-auto grid w-[min(100%-3rem,1400px)] gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.55fr)] lg:items-end lg:py-24">
          <div>
            <Kicker>Formations sécurité</Kicker>
            <h1
              id="catalogue-title"
              className="display title-signal mt-7 max-w-[11ch] text-[clamp(2.35rem,7vw,5.25rem)] leading-[0.9]"
            >
              Catalogue des formations.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
              Des parcours pour prévenir les risques, actualiser les compétences et préparer les
              équipes aux situations de travail. Durées, tarifs et disponibilités sont indicatifs.
            </p>
          </div>

          <aside
            aria-label="Repères du catalogue"
            className="cut border border-ink/25 bg-ivoire/85 p-6 backdrop-blur-sm sm:p-8"
          >
            <p className="display text-6xl leading-none text-[#177E74]">{formations.length}</p>
            <p className="mt-2 font-grotesk text-lg font-extrabold">formations présentées</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/15 pt-5 text-sm">
              <div>
                <dt className="text-ink/60">Thématiques</dt>
                <dd className="mt-1 font-grotesk text-xl font-extrabold">{THEMES.length}</dd>
              </div>
              <div>
                <dt className="text-ink/60">Publics</dt>
                <dd className="mt-1 font-grotesk text-xl font-extrabold">B2B · B2C</dd>
              </div>
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-ink/60">
              Données fictives et illustratives — maquette de démonstration.
            </p>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="catalogue-filters-title"
        className="mx-auto w-[min(100%-3rem,1400px)] py-12 sm:py-16"
      >
        <div className="cut border border-ink/25 bg-ivoire p-5 sm:p-7 lg:p-8">
          <div className="grid gap-7 lg:grid-cols-[minmax(240px,0.8fr)_minmax(0,2fr)] lg:gap-10">
            <div>
              <h2 id="catalogue-filters-title" className="font-grotesk text-xl font-extrabold">
                Affiner le catalogue
              </h2>
              <p id="catalogue-search-hint" className="mt-2 text-sm leading-relaxed text-ink/60">
                Recherchez un titre, une thématique ou un mot-clé, puis combinez les critères.
              </p>

              <label
                htmlFor="catalogue-search"
                className="mt-6 block font-grotesk text-sm font-extrabold"
              >
                Rechercher dans le catalogue
              </label>
              <div className="relative mt-2">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/60"
                >
                  <circle cx="11" cy="11" r="6.5" />
                  <path d="m16 16 4 4" />
                </svg>
                <input
                  id="catalogue-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-describedby="catalogue-search-hint"
                  aria-controls="catalogue-results"
                  autoComplete="off"
                  placeholder="Ex. secourisme"
                  className="cut-sm min-h-12 w-full border border-ink/25 bg-creme px-4 py-3 pl-12 text-base placeholder:text-ink/60 hover:border-ink/60 focus-visible:border-orange"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-[1.5fr_0.65fr_0.65fr]">
              <fieldset className="min-w-0">
                <legend className="font-grotesk text-sm font-extrabold">Thématique</legend>
                <div
                  className="mt-3 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filtrer par thématique"
                >
                  {THEMES.map((theme) => {
                    const active = themes.includes(theme)
                    return (
                      <button
                        key={theme}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setThemes((current) => toggleItem(current, theme))}
                        className={filterButtonClasses(active)}
                      >
                        {theme}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="font-grotesk text-sm font-extrabold">Public</legend>
                <div
                  className="mt-3 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filtrer par public"
                >
                  {PUBLICS.map((publicCible) => {
                    const active = publics.includes(publicCible)
                    return (
                      <button
                        key={publicCible}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPublics((current) => toggleItem(current, publicCible))}
                        className={filterButtonClasses(active)}
                      >
                        {publicCible}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="font-grotesk text-sm font-extrabold">Modalité</legend>
                <div
                  className="mt-3 flex flex-wrap gap-2"
                  role="group"
                  aria-label="Filtrer par modalité"
                >
                  {MODALITES.map((modalite) => {
                    const active = modalites.includes(modalite)
                    return (
                      <button
                        key={modalite}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setModalites((current) => toggleItem(current, modalite))}
                        className={filterButtonClasses(active)}
                      >
                        {modalite}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            </div>
          </div>
        </div>

        <div className="mt-10 flex min-h-12 flex-wrap items-center justify-between gap-4 border-b border-ink/20 pb-5">
          <h2 className="font-grotesk text-lg font-extrabold" aria-live="polite" aria-atomic="true">
            {resultLabel}
            {' '}
            <span className="ml-2 text-sm font-normal text-ink/60">sur {formations.length}</span>
          </h2>
          <button
            type="button"
            onClick={resetFilters}
            disabled={!hasActiveFilters}
            className="min-h-11 px-1 text-sm font-semibold text-orange-deep underline-offset-4 transition-colors hover:underline disabled:cursor-not-allowed disabled:text-ink/35 disabled:no-underline"
          >
            Réinitialiser les filtres
          </button>
        </div>

        <div id="catalogue-results" className="mt-7" aria-busy={query !== deferredQuery}>
          {results.length === 0 ? (
            <div className="cut border border-ink/25 bg-ivoire px-6 py-14 text-center sm:px-10 sm:py-20">
              <p className="font-grotesk text-2xl font-extrabold">Aucune formation trouvée.</p>
              <p className="mx-auto mt-3 max-w-lg leading-relaxed text-ink/65">
                Aucun intitulé ne correspond à cette combinaison. Modifiez un critère ou revenez
                au catalogue complet.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="cut-sm mt-7 min-h-11 bg-orange px-5 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Voir toutes les formations
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((formation, index) => (
                <FormationCard key={formation.id} formation={formation} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
