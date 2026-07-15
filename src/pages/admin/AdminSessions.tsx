import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Seo } from '@/components/Seo'
import { useAdminDemo, type AdminSession } from '@/components/admin/AdminDemoProvider'

interface SessionDraft {
  formationId: string
  date: string
  lieu: string
  capacite: string
  placesRestantes: string
}

interface SessionFormErrors {
  lieu?: string
  capacite?: string
  placesRestantes?: string
}

const monthNames = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
]
const weekDays = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']

const fieldClassName =
  'mt-2 min-h-11 w-full border border-ink/25 bg-creme px-4 py-3 focus-visible:border-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange'

function parseIso(date: string): Date {
  return new Date(`${date}T12:00:00`)
}

function toIso(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function inDays(days: number): string {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() + days)
  return toIso(date)
}

function monthNumber(year: number, month: number): number {
  return year * 12 + month
}

const longDate = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const shortDate = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

export default function AdminSessions() {
  const { sessions, setSessions, formations, notify } = useAdminDemo()
  const initialSession = [...sessions].sort((a, b) => a.date.localeCompare(b.date))[0]
  const initialDate = initialSession?.date ?? inDays(1)
  const initialCursor = parseIso(initialDate)
  const [cursor, setCursor] = useState({
    year: initialCursor.getFullYear(),
    month: initialCursor.getMonth(),
  })
  const [selectedDate, setSelectedDate] = useState(initialDate)
  const [query, setQuery] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [formErrors, setFormErrors] = useState<SessionFormErrors>({})
  const addButtonRef = useRef<HTMLButtonElement>(null)
  const calendarTitleRef = useRef<HTMLHeadingElement>(null)
  const locationInputRef = useRef<HTMLInputElement>(null)
  const capacityInputRef = useRef<HTMLInputElement>(null)
  const remainingPlacesInputRef = useRef<HTMLInputElement>(null)
  const [draft, setDraft] = useState<SessionDraft>({
    formationId: formations[0]?.id ?? '',
    date: inDays(7),
    lieu: 'Paris 12e',
    capacite: '12',
    placesRestantes: '12',
  })

  const formationById = useMemo(
    () => new Map(formations.map((formation) => [formation.id, formation])),
    [formations],
  )
  const sessionsByDate = useMemo(() => {
    const grouped = new Map<string, AdminSession[]>()
    sessions.forEach((session) => {
      grouped.set(session.date, [...(grouped.get(session.date) ?? []), session])
    })
    return grouped
  }, [sessions])

  const orderedSessions = useMemo(
    () => [...sessions].sort((a, b) => a.date.localeCompare(b.date)),
    [sessions],
  )
  const minSessionDate = orderedSessions[0]?.date ?? initialDate
  const maxSessionDate = orderedSessions[orderedSessions.length - 1]?.date ?? initialDate
  const minDate = parseIso(minSessionDate)
  const maxDate = parseIso(maxSessionDate)
  const cursorNumber = monthNumber(cursor.year, cursor.month)
  const minMonth = monthNumber(minDate.getFullYear(), minDate.getMonth())
  const maxMonth = monthNumber(maxDate.getFullYear(), maxDate.getMonth())
  const previousDisabled = cursorNumber <= minMonth
  const nextDisabled = cursorNumber >= maxMonth

  const monthKey = `${cursor.year}-${String(cursor.month + 1).padStart(2, '0')}`
  const monthSessionCount = sessions.filter((session) => session.date.startsWith(monthKey)).length
  const selectedSessions = sessionsByDate.get(selectedDate) ?? []
  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate()
  const leadingDays = (new Date(cursor.year, cursor.month, 1).getDay() + 6) % 7

  const filteredSessions = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fr-FR')
    if (!normalizedQuery) return orderedSessions

    return orderedSessions.filter((session) => {
      const formation = formationById.get(session.formationId)
      return `${formation?.titre ?? ''} ${session.lieu} ${session.date}`
        .toLocaleLowerCase('fr-FR')
        .includes(normalizedQuery)
    })
  }, [formationById, orderedSessions, query])

  const moveMonth = (step: -1 | 1) => {
    if ((step === -1 && previousDisabled) || (step === 1 && nextDisabled)) return
    const date = new Date(cursor.year, cursor.month + step, 1)
    const nextCursor = { year: date.getFullYear(), month: date.getMonth() }
    const nextMonthKey = `${nextCursor.year}-${String(nextCursor.month + 1).padStart(2, '0')}`
    const firstSessionDate = orderedSessions.find((session) => session.date.startsWith(nextMonthKey))?.date

    setCursor(nextCursor)
    setSelectedDate(firstSessionDate ?? `${nextMonthKey}-01`)
  }

  const revealForm = () => {
    setFormOpen(true)
    requestAnimationFrame(() => document.getElementById('new-session-title')?.focus())
  }

  const closeForm = () => {
    setFormOpen(false)
    setFormErrors({})
    requestAnimationFrame(() => addButtonRef.current?.focus())
  }

  const showInCalendar = (dateIso: string) => {
    const date = parseIso(dateIso)
    setCursor({ year: date.getFullYear(), month: date.getMonth() })
    setSelectedDate(dateIso)
    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document
        .getElementById('admin-sessions-calendar')
        ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      calendarTitleRef.current?.focus({ preventScroll: true })
    })
  }

  const addSession = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const capacity = Number(draft.capacite)
    const remaining = Number(draft.placesRestantes)
    const errors: SessionFormErrors = {}

    if (!draft.lieu.trim()) {
      errors.lieu = 'Le lieu est requis.'
    }
    if (!Number.isInteger(capacity) || capacity < 1) {
      errors.capacite = 'La capacité doit être un nombre entier supérieur à zéro.'
    }
    if (!Number.isInteger(remaining) || remaining < 0 || remaining > capacity) {
      errors.placesRestantes = 'Les places restantes doivent être comprises entre 0 et la capacité.'
    }

    setFormErrors(errors)
    if (Object.keys(errors).length > 0) {
      const firstInvalidField = errors.lieu
        ? locationInputRef.current
        : errors.capacite
          ? capacityInputRef.current
          : remainingPlacesInputRef.current
      requestAnimationFrame(() => firstInvalidField?.focus())
      return
    }

    const newSession: AdminSession = {
      id: `demo-s${String(sessions.length + 1).padStart(2, '0')}`,
      formationId: draft.formationId,
      date: draft.date,
      lieu: draft.lieu.trim(),
      capacite: capacity,
      placesRestantes: remaining,
    }

    setSessions((current) => [...current, newSession])
    setFormOpen(false)
    showInCalendar(newSession.date)
    notify('Session ajoutée — modification simulée (maquette)')
    setDraft((current) => ({ ...current, date: inDays(7) }))
  }

  const uniqueLocations = new Set(sessions.map((session) => session.lieu)).size
  const remainingPlaces = sessions.reduce((total, session) => total + session.placesRestantes, 0)

  return (
    <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
      <Seo title="Gestion des sessions — admin démo" noIndex />

      <header className="flex flex-col gap-4 border-b border-ink/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet">Planification locale</p>
          <h1 tabIndex={-1} className="display title-signal mt-3 text-section outline-none">Sessions.</h1>
          <p className="mt-3 text-sm text-ink/60">Calendrier et ajouts entièrement fictifs — aucune réservation réelle.</p>
        </div>
        <button
          ref={addButtonRef}
          type="button"
          onClick={revealForm}
          aria-expanded={formOpen}
          aria-controls="new-session-panel"
          className="cut-sm min-h-11 bg-orange px-5 py-3 font-semibold text-ink"
        >
          Ajouter une session
        </button>
      </header>

      <section aria-label="Indicateurs des sessions" className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Sessions planifiées', value: sessions.length },
          { label: 'Lieux représentés', value: uniqueLocations },
          { label: 'Places disponibles', value: remainingPlaces },
        ].map((item) => (
          <article key={item.label} className="cut-sm border border-ink/20 bg-ivoire p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/55">{item.label}</p>
            <p className="mt-3 font-grotesk text-3xl font-extrabold">{item.value}</p>
            <p className="mt-1 text-xs text-ink/65">Donnée illustrative</p>
          </article>
        ))}
      </section>

      <section
        id="admin-sessions-calendar"
        className="mt-6 scroll-mt-5 grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]"
        aria-labelledby="calendar-title"
      >
        <div className="cut-sm border border-ink/20 bg-ivoire p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-ink/15 pb-4">
            <button
              type="button"
              aria-label="Mois précédent"
              aria-disabled={previousDisabled}
              onClick={() => moveMonth(-1)}
              className={`grid h-11 w-11 place-items-center border text-xl ${previousDisabled ? 'border-ink/10 text-ink/25' : 'border-ink/25 hover:border-ink/60'}`}
            >
              ←
            </button>
            <div className="text-center" aria-live="polite" aria-atomic="true">
              <h2
                ref={calendarTitleRef}
                id="calendar-title"
                tabIndex={-1}
                className="font-grotesk text-xl font-extrabold outline-none"
              >
                {monthNames[cursor.month]} {cursor.year}
              </h2>
              <p className="mt-1 text-xs text-ink/50">
                {monthSessionCount} session{monthSessionCount !== 1 ? 's' : ''} ce mois
              </p>
            </div>
            <button
              type="button"
              aria-label="Mois suivant"
              aria-disabled={nextDisabled}
              onClick={() => moveMonth(1)}
              className={`grid h-11 w-11 place-items-center border text-xl ${nextDisabled ? 'border-ink/10 text-ink/25' : 'border-ink/25 hover:border-ink/60'}`}
            >
              →
            </button>
          </div>

          <div aria-label={`Calendrier ${monthNames[cursor.month]} ${cursor.year}`} className="mt-4 grid grid-cols-7 gap-1 sm:gap-2">
            {weekDays.map((day) => (
              <div key={day} aria-hidden="true" className="py-2 text-center text-[0.65rem] font-bold uppercase text-ink/65 sm:text-xs">
                {day}
              </div>
            ))}
            {Array.from({ length: leadingDays }, (_, index) => (
              <div key={`empty-${index}`} aria-hidden="true" />
            ))}
            {Array.from({ length: daysInMonth }, (_, index) => {
              const day = index + 1
              const dateIso = `${cursor.year}-${String(cursor.month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
              const daySessions = sessionsByDate.get(dateIso) ?? []
              const selected = selectedDate === dateIso
              const dateLabel = longDate.format(parseIso(dateIso))

              return (
                <div key={dateIso}>
                  <button
                    type="button"
                    aria-label={`${dateLabel}, ${daySessions.length} session${daySessions.length > 1 ? 's' : ''}`}
                    aria-pressed={selected}
                    onClick={() => setSelectedDate(dateIso)}
                    className={`relative grid aspect-square min-h-11 w-full place-items-center border text-sm font-semibold transition-colors ${selected ? 'border-ink bg-ink text-creme' : 'border-ink/10 hover:border-ink/40'}`}
                  >
                    {day}
                    {daySessions.length ? (
                      <span
                        aria-hidden="true"
                        className={`absolute bottom-1.5 h-1.5 w-1.5 rounded-full ${selected ? 'bg-peche' : 'bg-turquoise'}`}
                      />
                    ) : null}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        <div className="cut-sm border border-ink/20 bg-ivoire p-5 sm:p-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet">Jour sélectionné</p>
          <h2 className="mt-2 font-grotesk text-xl font-extrabold capitalize">
            {longDate.format(parseIso(selectedDate))}
          </h2>

          {selectedSessions.length ? (
            <ul className="mt-5 divide-y divide-ink/10">
              {selectedSessions.map((session) => {
                const formation = formationById.get(session.formationId)
                return (
                  <li key={session.id} className="py-4 first:pt-0">
                    <p className="font-grotesk font-extrabold">{formation?.titre ?? 'Formation inconnue'}</p>
                    <p className="mt-1 text-sm text-ink/60">{session.lieu}</p>
                    <p className="mt-2 text-xs font-semibold text-[#177E74]">
                      {session.placesRestantes} places restantes sur {session.capacite}
                    </p>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="mt-5 border border-dashed border-ink/20 p-5 text-sm text-ink/60">
              Aucune session planifiée ce jour.
            </div>
          )}
        </div>
      </section>

      {formOpen ? (
        <section id="new-session-panel" className="cut mt-6 border border-ink/20 bg-ivoire p-5 sm:p-7" aria-labelledby="new-session-title">
          <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet">Ajout simulé</p>
              <h2 id="new-session-title" tabIndex={-1} className="mt-2 font-grotesk text-2xl font-extrabold outline-none">
                Nouvelle session
              </h2>
            </div>
            <button type="button" onClick={closeForm} className="grid h-11 w-11 place-items-center border border-ink/25 text-xl" aria-label="Fermer le formulaire">
              ×
            </button>
          </div>

          <form onSubmit={addSession} className="mt-6">
            {Object.values(formErrors).some(Boolean) ? (
              <p role="alert" className="mb-5 border-l-4 border-violet-deep bg-violet/10 p-4 text-sm font-semibold">
                Vérifiez les champs signalés avant d’ajouter la session.
              </p>
            ) : null}
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <label className="block md:col-span-2 xl:col-span-1">
                <span className="font-grotesk text-sm font-extrabold">Formation *</span>
                <select required value={draft.formationId} onChange={(event) => setDraft((current) => ({ ...current, formationId: event.target.value }))} className={fieldClassName}>
                  {formations.map((formation) => <option key={formation.id} value={formation.id}>{formation.titre}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">Date *</span>
                <input type="date" required min={toIso(new Date())} value={draft.date} onChange={(event) => setDraft((current) => ({ ...current, date: event.target.value }))} className={fieldClassName} />
              </label>
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">Lieu *</span>
                <input
                  ref={locationInputRef}
                  required
                  value={draft.lieu}
                  aria-invalid={!!formErrors.lieu}
                  aria-describedby={formErrors.lieu ? 'session-lieu-error' : undefined}
                  onChange={(event) => {
                    setDraft((current) => ({ ...current, lieu: event.target.value }))
                    setFormErrors((current) => ({ ...current, lieu: undefined }))
                  }}
                  className={fieldClassName}
                />
                {formErrors.lieu ? (
                  <span id="session-lieu-error" className="mt-2 block text-sm font-semibold text-violet-deep">
                    {formErrors.lieu}
                  </span>
                ) : null}
              </label>
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">Capacité *</span>
                <input
                  ref={capacityInputRef}
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={draft.capacite}
                  aria-invalid={!!formErrors.capacite}
                  aria-describedby={formErrors.capacite ? 'session-capacite-error' : undefined}
                  onChange={(event) => {
                    setDraft((current) => ({ ...current, capacite: event.target.value }))
                    setFormErrors((current) => ({ ...current, capacite: undefined }))
                  }}
                  className={fieldClassName}
                />
                {formErrors.capacite ? (
                  <span id="session-capacite-error" className="mt-2 block text-sm font-semibold text-violet-deep">
                    {formErrors.capacite}
                  </span>
                ) : null}
              </label>
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">Places restantes *</span>
                <input
                  ref={remainingPlacesInputRef}
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={draft.placesRestantes}
                  aria-invalid={!!formErrors.placesRestantes}
                  aria-describedby={formErrors.placesRestantes ? 'session-places-error' : undefined}
                  onChange={(event) => {
                    setDraft((current) => ({ ...current, placesRestantes: event.target.value }))
                    setFormErrors((current) => ({ ...current, placesRestantes: undefined }))
                  }}
                  className={fieldClassName}
                />
                {formErrors.placesRestantes ? (
                  <span id="session-places-error" className="mt-2 block text-sm font-semibold text-violet-deep">
                    {formErrors.placesRestantes}
                  </span>
                ) : null}
              </label>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="submit" className="cut-sm min-h-11 bg-orange px-5 py-3 font-semibold text-ink">Ajouter à la démo</button>
              <button type="button" onClick={closeForm} className="cut-sm min-h-11 border border-ink/25 px-5 py-3 font-semibold hover:border-ink/60">Annuler</button>
            </div>
          </form>
        </section>
      ) : null}

      <section className="mt-6" aria-labelledby="sessions-table-title">
        <div className="flex flex-col gap-4 border border-ink/20 bg-ivoire p-4 sm:flex-row sm:items-end sm:justify-between">
          <label className="block w-full max-w-xl">
            <span className="font-grotesk text-sm font-extrabold">Rechercher dans les sessions</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Formation, lieu ou date" className={fieldClassName} />
          </label>
          <p aria-live="polite" className="text-sm font-semibold text-ink/60">
            {filteredSessions.length} session{filteredSessions.length !== 1 ? 's' : ''} affichée{filteredSessions.length !== 1 ? 's' : ''}
          </p>
        </div>

        <h2 id="sessions-table-title" className="sr-only">Liste des sessions</h2>
        <p className="border-x border-ink/20 bg-ivoire px-4 pt-4 text-xs font-semibold text-ink/55 xl:hidden">
          Faites glisser le tableau horizontalement pour voir toutes les colonnes.
        </p>
        <div role="region" aria-label="Tableau des sessions, défilement horizontal possible" tabIndex={0} className="overflow-x-auto border-x border-b border-ink/20 bg-ivoire">
          <table className="w-full min-w-[940px] border-collapse text-left text-sm">
            <caption className="sr-only">Sessions de formation fictives triées par date</caption>
            <thead>
              <tr className="bg-ink/[0.035]">
                {['Date', 'Formation', 'Lieu', 'Disponibilité', 'Capacité', 'Action'].map((label) => (
                  <th key={label} scope="col" className="border-b border-ink/20 px-4 py-3 font-grotesk font-extrabold">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredSessions.map((session) => {
                const formation = formationById.get(session.formationId)
                return (
                  <tr key={session.id}>
                    <th scope="row" className="whitespace-nowrap border-b border-ink/10 px-4 py-4 font-grotesk font-extrabold">{shortDate.format(parseIso(session.date))}</th>
                    <td className="max-w-sm border-b border-ink/10 px-4 py-4 font-semibold">{formation?.titre ?? 'Formation inconnue'}</td>
                    <td className="border-b border-ink/10 px-4 py-4">{session.lieu}</td>
                    <td className="border-b border-ink/10 px-4 py-4 text-[#177E74]">{session.placesRestantes} places</td>
                    <td className="border-b border-ink/10 px-4 py-4">{session.capacite}</td>
                    <td className="border-b border-ink/10 px-4 py-4">
                      <button type="button" onClick={() => showInCalendar(session.date)} className="cut-sm min-h-11 border border-ink/25 px-3 py-2 font-semibold hover:border-ink/60">
                        Voir au calendrier
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {filteredSessions.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-grotesk text-lg font-extrabold">Aucune session trouvée.</p>
              <button type="button" onClick={() => setQuery('')} className="mt-3 min-h-11 font-semibold text-orange-deep hover:underline">Réinitialiser la recherche</button>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  )
}
