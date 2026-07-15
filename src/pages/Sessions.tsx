import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Card, Kicker } from '@/components/ui'
import { Seo } from '@/components/Seo'
import { sessions } from '@/data/sessions'
import { formations } from '@/data/formations'

const moisFr = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
]
const joursFr = [
  { court: 'L', long: 'Lundi' },
  { court: 'M', long: 'Mardi' },
  { court: 'M', long: 'Mercredi' },
  { court: 'J', long: 'Jeudi' },
  { court: 'V', long: 'Vendredi' },
  { court: 'S', long: 'Samedi' },
  { court: 'D', long: 'Dimanche' },
] as const

function monthIndex(year: number, month: number) {
  return year * 12 + month
}

function cursorFromMonthIndex(index: number) {
  return { year: Math.floor(index / 12), month: index % 12 }
}

function sessionMonthIndex(isoDate: string) {
  const [year, month] = isoDate.split('-').map(Number)
  return monthIndex(year, month - 1)
}

function formatCalendarDay(year: number, month: number, day: number) {
  return new Date(year, month, day).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const sessionMonthIndexes = sessions.map((session) => sessionMonthIndex(session.date))
const minSessionMonthIndex = Math.min(...sessionMonthIndexes)
const maxSessionMonthIndex = Math.max(...sessionMonthIndexes)

function byId(id: string) {
  return formations.find((f) => f.id === id)
}

function firstSessionInMonth(year: number, month: number): string | null {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}`
  const inMonth = sessions
    .filter((s) => s.date.startsWith(prefix))
    .sort((a, b) => a.date.localeCompare(b.date))
  return inMonth[0]?.date ?? null
}

function tabClass(active: boolean) {
  return [
    'cut-sm min-h-11 border px-5 py-2.5 text-sm font-semibold transition-colors duration-200',
    active
      ? 'border-ink bg-ink text-creme'
      : 'border-ink/25 bg-creme/40 text-ink hover:border-ink hover:text-ink',
  ].join(' ')
}

export default function Sessions() {
  const today = new Date()
  const currentMonthIndex = monthIndex(today.getFullYear(), today.getMonth())
  const initialMonthIndex = Math.min(
    maxSessionMonthIndex,
    Math.max(minSessionMonthIndex, currentMonthIndex),
  )
  const initialCursor = cursorFromMonthIndex(initialMonthIndex)
  const [view, setView] = useState<'calendrier' | 'liste'>('calendrier')
  const [cursor, setCursor] = useState(initialCursor)
  const [selected, setSelected] = useState<string | null>(() =>
    firstSessionInMonth(initialCursor.year, initialCursor.month),
  )
  const [filterTheme, setFilterTheme] = useState('')
  const [filterLieu, setFilterLieu] = useState('')

  // Reset selected day when cursor (month/year) changes
  useEffect(() => {
    setSelected(firstSessionInMonth(cursor.year, cursor.month))
  }, [cursor.year, cursor.month])

  const sessionsByDay = useMemo(() => {
    const map = new Map<string, typeof sessions>()
    for (const s of sessions) {
      const list = map.get(s.date) ?? []
      list.push(s)
      map.set(s.date, list)
    }
    return map
  }, [])

  const { year, month } = cursor
  const visibleMonthIndex = monthIndex(year, month)
  const canShowPreviousMonth = visibleMonthIndex > minSessionMonthIndex
  const canShowNextMonth = visibleMonthIndex < maxSessionMonthIndex
  const prevMonth = () => {
    if (!canShowPreviousMonth) return
    setCursor(cursorFromMonthIndex(visibleMonthIndex - 1))
  }
  const nextMonth = () => {
    if (!canShowNextMonth) return
    setCursor(cursorFromMonthIndex(visibleMonthIndex + 1))
  }
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  // getDay(): 0 = dimanche → offset lundi-premier
  const offset = (new Date(year, month, 1).getDay() + 6) % 7
  const selectedSessions = selected ? (sessionsByDay.get(selected) ?? []) : []

  // List view data
  const lieux = useMemo(() => [...new Set(sessions.map((s) => s.lieu))].sort(), [])
  const themes = useMemo(() => {
    const set = new Set<string>()
    for (const s of sessions) {
      const f = byId(s.formationId)
      if (f?.theme) set.add(f.theme)
    }
    return [...set].sort()
  }, [])

  const liste = useMemo(
    () =>
      sessions
        .filter((s) => {
          const f = byId(s.formationId)
          return (
            (!filterTheme || f?.theme === filterTheme) &&
            (!filterLieu || s.lieu === filterLieu)
          )
        })
        .sort((a, b) => a.date.localeCompare(b.date)),
    [filterTheme, filterLieu],
  )

  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title="Sessions de formation"
        description="Retrouvez toutes les sessions de formation disponibles. Durées et disponibilités indicatives — maquette de démonstration."
      />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="sessions-title"
        className="aurora-solaire relative isolate overflow-hidden border-b border-ink/20"
      >
        <div className="relative z-10 mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20 lg:py-24">
          <Kicker>Calendrier</Kicker>
          <h1
            id="sessions-title"
            className="display title-signal mt-7 max-w-[16ch] text-[clamp(2.35rem,7vw,5.25rem)] leading-[0.9]"
          >
            Calendrier des sessions.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Retrouvez toutes les sessions disponibles. Durées et disponibilités indicatives.
          </p>
        </div>
      </section>

      {/* ── Content ───────────────────────────────────────────────────── */}
      <section className="mx-auto w-[min(100%-3rem,1400px)] py-12 sm:py-16">

        {/* View tabs */}
        <div role="group" aria-label="Mode d'affichage des sessions" className="mb-8 flex gap-2">
          <button
            type="button"
            id="tab-calendrier"
            aria-pressed={view === 'calendrier'}
            aria-controls="view-calendrier"
            onClick={() => setView('calendrier')}
            className={tabClass(view === 'calendrier')}
          >
            Calendrier
          </button>
          <button
            type="button"
            id="tab-liste"
            aria-pressed={view === 'liste'}
            aria-controls="view-liste"
            onClick={() => setView('liste')}
            className={tabClass(view === 'liste')}
          >
            Liste
          </button>
        </div>

        {/* ── Calendar view ─────────────────────────────────────────── */}
        {view === 'calendrier' && (
          <div
            id="view-calendrier"
            role="region"
            aria-label="Vue calendrier des sessions"
            className="grid gap-8 lg:grid-cols-[420px_1fr]"
          >
            <Card>
              {/* Month navigation */}
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  aria-label="Mois précédent"
                  aria-disabled={!canShowPreviousMonth}
                  onClick={prevMonth}
                  className="flex h-9 w-9 items-center justify-center text-lg text-ink transition-colors hover:text-orange focus-visible:outline-2 focus-visible:outline-orange aria-disabled:cursor-not-allowed aria-disabled:text-ink/25 aria-disabled:hover:text-ink/25"
                >
                  ←
                </button>
                <p
                  className="font-grotesk text-xl font-extrabold"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {moisFr[month]} {year}
                </p>
                <button
                  type="button"
                  aria-label="Mois suivant"
                  aria-disabled={!canShowNextMonth}
                  onClick={nextMonth}
                  className="flex h-9 w-9 items-center justify-center text-lg text-ink transition-colors hover:text-orange focus-visible:outline-2 focus-visible:outline-orange aria-disabled:cursor-not-allowed aria-disabled:text-ink/25 aria-disabled:hover:text-ink/25"
                >
                  →
                </button>
              </div>

              {/* Day grid */}
              <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">
                {joursFr.map(({ court, long }) => (
                  <span
                    key={long}
                    className="pb-1 text-[0.65rem] font-semibold uppercase text-ink/60"
                  >
                    <abbr title={long} aria-label={long} className="no-underline">
                      {court}
                    </abbr>
                  </span>
                ))}
                {Array.from({ length: offset }).map((_, i) => (
                  <span key={`e${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1
                  const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
                  const has = sessionsByDay.has(iso)
                  const isSelected = selected === iso
                  const dateLabel = formatCalendarDay(year, month, day)
                  const sessionCount = sessionsByDay.get(iso)?.length ?? 0
                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={!has}
                      onClick={() => setSelected(iso)}
                      aria-pressed={has ? isSelected : undefined}
                      aria-label={
                        has
                          ? `${dateLabel} — ${sessionCount} session${sessionCount > 1 ? 's' : ''} ouverte${sessionCount > 1 ? 's' : ''}`
                          : `${dateLabel} — aucune session`
                      }
                      className={[
                        'flex aspect-square flex-col items-center justify-center gap-0.5 text-sm',
                        isSelected
                          ? 'bg-orange font-semibold text-ink'
                          : has
                            ? 'cursor-pointer font-medium hover:bg-ink/5'
                            : 'text-ink/35',
                      ].join(' ')}
                    >
                      {day}
                      {has && (
                        <i
                          aria-hidden="true"
                          className={[
                            'block h-1.5 w-1.5 rounded-full',
                            isSelected ? 'bg-ink' : 'bg-turquoise',
                          ].join(' ')}
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              <p className="mt-4 border-t border-ink/15 pt-3 text-xs text-ink/60">
                Point turquoise = session ouverte.
              </p>
            </Card>

            {/* Sessions panel */}
            <div aria-live="polite">
              {selectedSessions.length === 0 ? (
                <p className="border-l-4 border-ink/20 pl-5 text-ink/60">
                  Sélectionne un jour marqué d'un point pour afficher ses sessions.
                </p>
              ) : (
                <ul className="space-y-4">
                  {selectedSessions.map((s) => {
                    const f = byId(s.formationId)
                    return (
                      <li
                        key={s.id}
                        className="cut-sm flex flex-wrap items-center justify-between gap-4 border border-ink/25 bg-ivoire p-5"
                      >
                        <div>
                          <p className="font-grotesk font-extrabold">
                            {f ? (
                              <Link
                                to={`/formations/${f.slug}`}
                                className="hover:text-orange-deep hover:underline underline-offset-4"
                              >
                                {f.titre}
                              </Link>
                            ) : (
                              s.formationId
                            )}
                          </p>
                          <p className="mt-1 text-sm text-ink/65">
                            {new Date(s.date + 'T00:00:00').toLocaleDateString('fr-FR', {
                              weekday: 'long',
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}{' '}
                            · {s.lieu}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <Badge tone="turquoise">{s.placesRestantes} places</Badge>
                          <Link
                            to={`/contact?formation=${f?.slug ?? s.formationId}&date=${s.date}`}
                            className="text-sm font-semibold text-orange-deep hover:underline underline-offset-4"
                          >
                            Pré-réserver →
                          </Link>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* ── List view ─────────────────────────────────────────────── */}
        {view === 'liste' && (
          <div id="view-liste" role="region" aria-label="Vue liste des sessions">
            {/* Filters */}
            <div className="mb-6 flex flex-wrap gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="filter-theme" className="text-sm font-semibold">
                  Thématique
                </label>
                <select
                  id="filter-theme"
                  value={filterTheme}
                  onChange={(e) => setFilterTheme(e.target.value)}
                  className="cut-sm min-h-10 border border-ink/25 bg-creme px-4 py-2 text-sm focus-visible:outline-orange"
                >
                  <option value="">Toutes les thématiques</option>
                  {themes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="filter-lieu" className="text-sm font-semibold">
                  Ville
                </label>
                <select
                  id="filter-lieu"
                  value={filterLieu}
                  onChange={(e) => setFilterLieu(e.target.value)}
                  className="cut-sm min-h-10 border border-ink/25 bg-creme px-4 py-2 text-sm focus-visible:outline-orange"
                >
                  <option value="">Toutes les villes</option>
                  {lieux.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Result count */}
            <p
              aria-live="polite"
              aria-atomic="true"
              className="mb-5 border-b border-ink/20 pb-4 font-grotesk font-extrabold"
            >
              {liste.length} session{liste.length === 1 ? '' : 's'}
              {' '}
              <span className="ml-2 text-sm font-normal text-ink/60">sur {sessions.length}</span>
            </p>

            {/* Empty state */}
            {liste.length === 0 ? (
              <div className="cut border border-ink/25 bg-ivoire px-6 py-14 text-center sm:px-10 sm:py-20">
                <p className="font-grotesk text-2xl font-extrabold">Aucune session trouvée.</p>
                <p className="mx-auto mt-3 max-w-lg leading-relaxed text-ink/65">
                  Aucune session ne correspond à cette combinaison. Modifiez un filtre ou
                  réinitialisez.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilterTheme('')
                    setFilterLieu('')
                  }}
                  className="cut-sm mt-7 min-h-11 bg-orange px-5 py-3 font-semibold text-ink transition-transform hover:-translate-y-0.5"
                >
                  Réinitialiser
                </button>
              </div>
            ) : (
              <ul className="space-y-3">
                {liste.map((s) => {
                  const f = byId(s.formationId)
                  return (
                    <li
                      key={s.id}
                      className="cut-sm flex flex-wrap items-center justify-between gap-4 border border-ink/25 bg-ivoire p-5"
                    >
                      <div>
                        <p className="font-grotesk font-extrabold">
                          {f ? (
                            <Link
                              to={`/formations/${f.slug}`}
                              className="hover:text-orange-deep hover:underline underline-offset-4"
                            >
                              {f.titre}
                            </Link>
                          ) : (
                            s.formationId
                          )}
                        </p>
                        <p className="mt-1 text-sm text-ink/65">
                          {new Date(s.date + 'T00:00:00').toLocaleDateString('fr-FR', {
                            weekday: 'long',
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}{' '}
                          · {s.lieu}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge tone="turquoise">{s.placesRestantes} places</Badge>
                        <Link
                          to={`/contact?formation=${f?.slug ?? s.formationId}&date=${s.date}`}
                          className="text-sm font-semibold text-orange-deep hover:underline underline-offset-4"
                        >
                          Pré-réserver →
                        </Link>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )}
      </section>
    </main>
  )
}
