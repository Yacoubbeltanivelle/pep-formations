import { useEffect, useMemo, useRef, useState } from 'react'
import { Seo } from '@/components/Seo'
import { useAdminDemo } from '@/components/admin/AdminDemoProvider'
import type { Lead, LeadStatus } from '@/data/leads'

type StatusFilter = 'tous' | LeadStatus
type TargetFilter = 'toutes' | 'B2B' | 'B2C'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const fieldClassName =
  'mt-2 min-h-11 w-full border border-ink/25 bg-creme px-4 py-3 focus-visible:border-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange'

function parseIso(date: string): Date {
  return new Date(`${date}T12:00:00`)
}

function statusLabel(status: LeadStatus): string {
  return status === 'nouveau' ? 'Nouveau' : 'Traité'
}

export default function AdminDemandes() {
  const { leads, setLeads, formations, notify } = useAdminDemo()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('tous')
  const [targetFilter, setTargetFilter] = useState<TargetFilter>('toutes')
  const [selectedId, setSelectedId] = useState(leads[0]?.id ?? '')
  const detailTitleRef = useRef<HTMLHeadingElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const formationById = useMemo(
    () => new Map(formations.map((formation) => [formation.id, formation])),
    [formations],
  )

  const filteredLeads = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fr-FR')

    return [...leads]
      .filter((lead) => {
        if (statusFilter !== 'tous' && lead.statut !== statusFilter) return false
        if (targetFilter !== 'toutes' && lead.cible !== targetFilter) return false
        if (!normalizedQuery) return true

        const formation = formationById.get(lead.formationId)
        return `${lead.nom} ${lead.entreprise ?? ''} ${lead.email} ${lead.telephone} ${lead.message} ${formation?.titre ?? ''}`
          .toLocaleLowerCase('fr-FR')
          .includes(normalizedQuery)
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [formationById, leads, query, statusFilter, targetFilter])

  const selectedLead = filteredLeads.find((lead) => lead.id === selectedId) ?? filteredLeads[0] ?? null
  const activeId = selectedLead?.id ?? ''
  const newCount = leads.filter((lead) => lead.statut === 'nouveau').length
  const treatedCount = leads.filter((lead) => lead.statut === 'traite').length
  const businessCount = leads.filter((lead) => lead.cible === 'B2B').length
  const hasActiveFilters = Boolean(query || statusFilter !== 'tous' || targetFilter !== 'toutes')

  useEffect(() => {
    if (activeId !== selectedId) setSelectedId(activeId)
  }, [activeId, selectedId])

  const focusDetail = () => {
    requestAnimationFrame(() => {
      detailTitleRef.current?.focus({ preventScroll: true })
      if (window.matchMedia('(max-width: 1279px)').matches) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        document
          .getElementById('lead-detail')
          ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
      }
    })
  }

  const selectLead = (lead: Lead) => {
    setSelectedId(lead.id)
    focusDetail()
  }

  const changeStatus = () => {
    if (!selectedLead) return

    const nextStatus: LeadStatus = selectedLead.statut === 'nouveau' ? 'traite' : 'nouveau'
    const currentIndex = filteredLeads.findIndex((lead) => lead.id === selectedLead.id)
    const willLeaveFilter = statusFilter !== 'tous' && statusFilter !== nextStatus
    const remaining = willLeaveFilter
      ? filteredLeads.filter((lead) => lead.id !== selectedLead.id)
      : filteredLeads
    const nextLead = remaining[Math.min(Math.max(currentIndex, 0), remaining.length - 1)]

    setLeads((current) =>
      current.map((lead) =>
        lead.id === selectedLead.id ? { ...lead, statut: nextStatus } : lead,
      ),
    )

    if (willLeaveFilter) {
      setSelectedId(nextLead?.id ?? '')
      requestAnimationFrame(() => {
        const target = nextLead
          ? document.getElementById(`lead-button-${nextLead.id}`)
          : document.getElementById('leads-empty-title')
        target?.focus()
      })
    }

    notify(`Demande marquée « ${statusLabel(nextStatus)} » — modification simulée (maquette)`)
  }

  const resetFilters = () => {
    setQuery('')
    setStatusFilter('tous')
    setTargetFilter('toutes')
    requestAnimationFrame(() => searchInputRef.current?.focus())
  }

  const filters: Array<{ value: StatusFilter; label: string; count: number }> = [
    { value: 'tous', label: 'Toutes', count: leads.length },
    { value: 'nouveau', label: 'Nouvelles', count: newCount },
    { value: 'traite', label: 'Traitées', count: treatedCount },
  ]

  return (
    <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
      <Seo title="Gestion des demandes — admin démo" noIndex />

      <header className="flex flex-col gap-4 border-b border-ink/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet">Boîte de réception fictive</p>
          <h1 tabIndex={-1} className="display title-signal mt-3 text-section outline-none">Demandes.</h1>
          <p className="mt-3 text-sm text-ink/60">Coordonnées et messages entièrement fictifs — aucune réponse n’est envoyée.</p>
        </div>
        <div className="cut-sm border border-turquoise/60 bg-ivoire px-5 py-3 text-sm font-extrabold text-[#177E74]">
          {newCount} nouvelle{newCount !== 1 ? 's' : ''} demande{newCount !== 1 ? 's' : ''}
        </div>
      </header>

      <section aria-label="Indicateurs des demandes" className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total', value: leads.length },
          { label: 'Nouvelles', value: newCount },
          { label: 'Traitées', value: treatedCount },
          { label: 'Demandes B2B', value: businessCount },
        ].map((item) => (
          <article key={item.label} className="cut-sm border border-ink/20 bg-ivoire p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/65">{item.label}</p>
            <p className="mt-3 font-grotesk text-3xl font-extrabold">{item.value}</p>
            <p className="mt-1 text-xs text-ink/60">Donnée illustrative</p>
          </article>
        ))}
      </section>

      <section className="mt-6 border border-ink/20 bg-ivoire p-4 sm:p-5" aria-labelledby="leads-filters-title">
        <h2 id="leads-filters-title" className="sr-only">Filtres des demandes</h2>
        <div className="grid gap-5 lg:grid-cols-[minmax(18rem,1fr)_auto] xl:grid-cols-[minmax(18rem,1fr)_auto_auto] xl:items-end">
          <label className="block">
            <span className="font-grotesk text-sm font-extrabold">Rechercher une demande</span>
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Nom, entreprise, email ou formation"
              className={fieldClassName}
            />
          </label>

          <fieldset>
            <legend className="font-grotesk text-sm font-extrabold">Statut</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {filters.map((filter) => {
                const active = statusFilter === filter.value
                return (
                  <button
                    key={filter.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStatusFilter(filter.value)}
                    className={`cut-sm min-h-11 border px-4 py-2 text-sm font-semibold ${active ? 'border-ink bg-ink text-creme' : 'border-ink/25 hover:border-ink/60'}`}
                  >
                    {filter.label} · {filter.count}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <label className="block">
            <span className="font-grotesk text-sm font-extrabold">Public</span>
            <select
              value={targetFilter}
              onChange={(event) => setTargetFilter(event.target.value as TargetFilter)}
              className={`${fieldClassName} min-w-40`}
            >
              <option value="toutes">Tous les publics</option>
              <option value="B2B">B2B</option>
              <option value="B2C">B2C</option>
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <p aria-live="polite" aria-atomic="true" className="text-sm font-semibold text-ink/60">
            {filteredLeads.length} demande{filteredLeads.length !== 1 ? 's' : ''} affichée{filteredLeads.length !== 1 ? 's' : ''}
          </p>
          {hasActiveFilters ? (
            <button type="button" onClick={resetFilters} className="min-h-11 px-3 text-sm font-semibold text-orange-deep hover:underline">
              Réinitialiser les filtres
            </button>
          ) : null}
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(20rem,0.8fr)_minmax(0,1.2fr)] xl:items-start">
        <section
          className={`cut-sm border border-ink/20 bg-ivoire ${filteredLeads.length === 0 ? 'xl:col-span-2' : ''}`}
          aria-labelledby="leads-list-title"
        >
          <div className="border-b border-ink/15 p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet">Messages reçus</p>
            <h2 id="leads-list-title" className="mt-2 font-grotesk text-xl font-extrabold">Liste des demandes</h2>
          </div>

          {filteredLeads.length ? (
            <ul className="divide-y divide-ink/10 p-2 sm:p-3">
              {filteredLeads.map((lead) => {
                const formation = formationById.get(lead.formationId)
                const selected = lead.id === activeId
                return (
                  <li key={lead.id}>
                    <button
                      id={`lead-button-${lead.id}`}
                      type="button"
                      aria-label={`Voir la demande de ${lead.nom}`}
                      aria-current={selected ? 'true' : undefined}
                      aria-controls="lead-detail"
                      onClick={() => selectLead(lead)}
                      className={`cut-sm my-1 w-full border p-4 text-left ${selected ? 'border-violet/50 bg-violet/[0.045]' : 'border-transparent hover:border-ink/20'}`}
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="min-w-0">
                          <span className="block font-grotesk font-extrabold">{lead.nom}</span>
                          <span className="mt-1 block truncate text-sm text-ink/65">
                            {lead.entreprise ?? 'Particulier'}
                          </span>
                        </span>
                        <span className="flex shrink-0 flex-wrap justify-end gap-1.5">
                          <span className="border border-violet/35 px-2 py-1 text-[0.65rem] font-bold uppercase text-violet-deep">
                            {lead.cible}
                          </span>
                          <span
                            className={
                              lead.statut === 'nouveau'
                                ? 'border border-turquoise/60 px-2 py-1 text-[0.65rem] font-bold uppercase text-[#177E74]'
                                : 'border border-ink/20 px-2 py-1 text-[0.65rem] font-bold uppercase text-ink/65'
                            }
                          >
                            {statusLabel(lead.statut)}
                          </span>
                        </span>
                      </span>
                      <span className="mt-3 block text-sm font-semibold text-ink/75">
                        {formation?.titre ?? 'Formation inconnue'}
                      </span>
                      <time dateTime={lead.date} className="mt-2 block text-xs capitalize text-ink/60">
                        {dateFormatter.format(parseIso(lead.date))}
                      </time>
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="p-7 text-center">
              <h3 id="leads-empty-title" tabIndex={-1} className="font-grotesk text-lg font-extrabold outline-none">
                {leads.length === 0 ? 'Aucune demande fictive pour le moment.' : 'Aucune demande trouvée.'}
              </h3>
              <p className="mt-2 text-sm text-ink/65">
                {leads.length === 0
                  ? 'Les demandes de démonstration apparaîtront ici.'
                  : 'Modifiez vos critères pour retrouver les messages fictifs.'}
              </p>
              {leads.length > 0 && hasActiveFilters ? (
                <button type="button" onClick={resetFilters} className="mt-3 min-h-11 font-semibold text-orange-deep hover:underline">
                  Réinitialiser les filtres
                </button>
              ) : null}
            </div>
          )}
        </section>

        {selectedLead ? (
          <aside
            id="lead-detail"
            aria-labelledby="lead-detail-title"
            className="cut scroll-mt-24 border border-ink/20 bg-ivoire p-5 sm:p-7 xl:sticky xl:top-6"
          >
            <div className="flex flex-col gap-4 border-b border-ink/15 pb-5 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet">Détail de la demande</p>
                <h2
                  ref={detailTitleRef}
                  id="lead-detail-title"
                  tabIndex={-1}
                  className="mt-2 font-grotesk text-2xl font-extrabold outline-none"
                >
                  {selectedLead.nom}
                </h2>
                <p className="mt-1 text-sm text-ink/65">ID : {selectedLead.id}</p>
              </div>
              <span
                className={
                  selectedLead.statut === 'nouveau'
                    ? 'w-fit border border-turquoise/60 px-2.5 py-1 text-xs font-bold uppercase text-[#177E74]'
                    : 'w-fit border border-ink/20 px-2.5 py-1 text-xs font-bold uppercase text-ink/65'
                }
              >
                {statusLabel(selectedLead.statut)}
              </span>
            </div>

            <dl className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink/65">Date</dt>
                <dd className="mt-1 capitalize">
                  <time dateTime={selectedLead.date}>{dateFormatter.format(parseIso(selectedLead.date))}</time>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink/65">Public</dt>
                <dd className="mt-1 font-semibold">{selectedLead.cible}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink/65">Entreprise</dt>
                <dd className="mt-1">{selectedLead.entreprise ?? 'Particulier'}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink/65">Formation</dt>
                <dd className="mt-1 font-semibold">{formationById.get(selectedLead.formationId)?.titre ?? 'Formation inconnue'}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink/65">Email fictif</dt>
                <dd className="mt-1 break-all">{selectedLead.email}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-ink/65">Téléphone fictif</dt>
                <dd className="mt-1">{selectedLead.telephone}</dd>
              </div>
            </dl>

            <div className="mt-6 border-l-4 border-violet bg-violet/[0.045] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink/65">Message</p>
              <blockquote className="mt-3 break-words leading-relaxed text-ink/75">{selectedLead.message}</blockquote>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-ink/15 pt-5">
              <button
                type="button"
                onClick={changeStatus}
                className="cut-sm min-h-11 bg-orange px-5 py-3 font-semibold text-ink"
              >
                {selectedLead.statut === 'nouveau' ? 'Marquer comme traitée' : 'Repasser en nouveau'}
              </button>
              <p className="max-w-sm text-xs text-ink/65">Action locale uniquement — le statut initial revient au rechargement.</p>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  )
}
