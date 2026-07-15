import { useMemo, useState, type FormEvent } from 'react'
import { Seo } from '@/components/Seo'
import {
  useAdminDemo,
  type AdminFormation,
} from '@/components/admin/AdminDemoProvider'
import type { Theme } from '@/data/types'

type SortKey = 'titre' | 'theme' | 'active'
type SortDirection = 'asc' | 'desc'

interface FormationDraft {
  titre: string
  theme: Theme
  accroche: string
  duree: string
  tarifIndicatif: string
  active: boolean
}

const themes: Theme[] = [
  'Incendie',
  'Secourisme',
  'Gestes & postures',
  'Habilitations',
  'Travail en hauteur',
  'Prévention des risques',
]

const fieldClassName =
  'mt-2 min-h-11 w-full border border-ink/25 bg-creme px-4 py-3 focus-visible:border-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange'

const emptyDraft: FormationDraft = {
  titre: '',
  theme: 'Incendie',
  accroche: '',
  duree: '',
  tarifIndicatif: '',
  active: true,
}

function toDraft(formation: AdminFormation): FormationDraft {
  return {
    titre: formation.titre,
    theme: formation.theme,
    accroche: formation.accroche,
    duree: formation.duree,
    tarifIndicatif: formation.tarifIndicatif,
    active: formation.active,
  }
}

export default function AdminFormations() {
  const { formations, setFormations, notify } = useAdminDemo()
  const firstFormation = formations[0]
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('titre')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [selectedId, setSelectedId] = useState(formations[0]?.id ?? '')
  const [draft, setDraft] = useState<FormationDraft>(() =>
    formations[0] ? toDraft(formations[0]) : emptyDraft,
  )

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fr-FR')
    const filtered = formations.filter((formation) => {
      if (!normalizedQuery) return true
      return `${formation.titre} ${formation.theme}`
        .toLocaleLowerCase('fr-FR')
        .includes(normalizedQuery)
    })

    return [...filtered].sort((a, b) => {
      let comparison = 0

      if (sortKey === 'active') {
        comparison = Number(a.active) - Number(b.active)
      } else {
        comparison = a[sortKey].localeCompare(b[sortKey], 'fr-FR')
      }

      return sortDirection === 'asc' ? comparison : -comparison
    })
  }, [formations, query, sortDirection, sortKey])

  if (!firstFormation) {
    return (
      <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
        <Seo title="Gestion des formations — admin démo" noIndex />
        <h1 tabIndex={-1} className="display title-signal text-section outline-none">Formations.</h1>
        <div className="cut mt-8 border border-ink/20 bg-ivoire p-8">
          <p className="font-grotesk text-xl font-extrabold">Aucune formation dans la démo.</p>
          <p className="mt-2 text-ink/60">Rechargez la page pour restaurer les données fictives initiales.</p>
        </div>
      </div>
    )
  }

  const selectedFormation = formations.find((formation) => formation.id === selectedId) ?? firstFormation

  const changeSort = (nextKey: SortKey) => {
    if (sortKey === nextKey) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(nextKey)
      setSortDirection('asc')
    }
  }

  const editFormation = (formation: AdminFormation) => {
    setSelectedId(formation.id)
    setDraft(toDraft(formation))
    requestAnimationFrame(() => {
      document.getElementById('formation-editor-title')?.focus()
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document
        .getElementById('formation-editor')
        ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    })
  }

  const toggleActive = (formation: AdminFormation) => {
    const nextActive = !formation.active
    setFormations((current) =>
      current.map((item) => (item.id === formation.id ? { ...item, active: nextActive } : item)),
    )
    if (selectedId === formation.id) {
      setDraft((current) => ({ ...current, active: nextActive }))
    }
    notify(
      `${nextActive ? 'Réactivation' : 'Désactivation'} simulée de « ${formation.titre} » (maquette)`,
    )
  }

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormations((current) =>
      current.map((formation) =>
        formation.id === selectedId ? { ...formation, ...draft } : formation,
      ),
    )
    notify('Formation mise à jour — modification simulée (maquette)')
  }

  const ariaSort = (key: SortKey): 'ascending' | 'descending' | 'none' =>
    sortKey === key ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'

  return (
    <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
      <Seo title="Gestion des formations — admin démo" noIndex />

      <header className="flex flex-col gap-4 border-b border-ink/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet">Catalogue administrable</p>
          <h1 tabIndex={-1} className="display title-signal mt-3 text-section outline-none">Formations.</h1>
          <p className="mt-3 text-sm text-ink/60">Édition locale uniquement — les mocks publics ne sont jamais modifiés.</p>
        </div>
        <button
          type="button"
          onClick={() => editFormation(firstFormation)}
          className="cut-sm min-h-11 bg-orange px-5 py-3 font-semibold text-ink"
        >
          Modifier la première fiche
        </button>
      </header>

      <section className="mt-6" aria-labelledby="formations-table-title">
        <div className="flex flex-col gap-4 border border-ink/20 bg-ivoire p-4 sm:flex-row sm:items-end sm:justify-between">
          <label className="block w-full max-w-xl">
            <span className="font-grotesk text-sm font-extrabold">Rechercher une formation</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Titre ou thématique"
              className={fieldClassName}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <p aria-live="polite" className="text-sm font-semibold text-ink/65">
              {results.length} formation{results.length > 1 ? 's' : ''} affichée{results.length > 1 ? 's' : ''}
            </p>
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="min-h-11 px-3 text-sm font-semibold text-orange-deep hover:underline"
              >
                Effacer la recherche
              </button>
            ) : null}
          </div>
        </div>

        <h2 id="formations-table-title" className="sr-only">Liste des formations</h2>
        <p className="border-x border-ink/20 bg-ivoire px-4 pt-4 text-xs font-semibold text-ink/55 xl:hidden">
          Faites glisser le tableau horizontalement pour voir les actions.
        </p>
        <div
          role="region"
          aria-label="Tableau des formations, défilement horizontal possible"
          tabIndex={0}
          className="overflow-x-auto border-x border-b border-ink/20 bg-ivoire focus-visible:outline-orange"
        >
          <table className="w-full min-w-[980px] border-collapse text-left text-sm">
            <caption className="sr-only">Formations de la maquette avec actions d’édition et de statut</caption>
            <thead>
              <tr className="bg-ink/[0.035]">
                <th scope="col" aria-sort={ariaSort('titre')} className="border-b border-ink/20 px-4 py-3">
                  <button type="button" onClick={() => changeSort('titre')} className="min-h-11 font-grotesk font-extrabold">
                    Formation {sortKey === 'titre' ? (sortDirection === 'asc' ? '↑' : '↓') : ''}
                  </button>
                </th>
                <th scope="col" aria-sort={ariaSort('theme')} className="border-b border-ink/20 px-4 py-3">
                  <button type="button" onClick={() => changeSort('theme')} className="min-h-11 font-grotesk font-extrabold">
                    Thématique {sortKey === 'theme' ? (sortDirection === 'asc' ? '↑' : '↓') : ''}
                  </button>
                </th>
                <th scope="col" className="border-b border-ink/20 px-4 py-3 font-grotesk font-extrabold">Modalités</th>
                <th scope="col" className="border-b border-ink/20 px-4 py-3 font-grotesk font-extrabold">Public</th>
                <th scope="col" aria-sort={ariaSort('active')} className="border-b border-ink/20 px-4 py-3">
                  <button type="button" onClick={() => changeSort('active')} className="min-h-11 font-grotesk font-extrabold">
                    Statut {sortKey === 'active' ? (sortDirection === 'asc' ? '↑' : '↓') : ''}
                  </button>
                </th>
                <th scope="col" className="border-b border-ink/20 px-4 py-3 font-grotesk font-extrabold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {results.map((formation) => (
                <tr key={formation.id} className={selectedId === formation.id ? 'bg-violet/[0.045]' : ''}>
                  <th scope="row" className="max-w-sm border-b border-ink/10 px-4 py-4 font-grotesk font-extrabold">
                    {formation.titre}
                  </th>
                  <td className="border-b border-ink/10 px-4 py-4">{formation.theme}</td>
                  <td className="border-b border-ink/10 px-4 py-4">{formation.modalites.join(' / ')}</td>
                  <td className="border-b border-ink/10 px-4 py-4">{formation.publics.join(' / ')}</td>
                  <td className="border-b border-ink/10 px-4 py-4">
                    <span
                      className={
                        formation.active
                          ? 'inline-block border border-turquoise/60 px-2.5 py-1 text-xs font-bold uppercase text-[#177E74]'
                          : 'inline-block border border-ink/25 px-2.5 py-1 text-xs font-bold uppercase text-ink/55'
                      }
                    >
                      {formation.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="border-b border-ink/10 px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => editFormation(formation)}
                        aria-controls="formation-editor"
                        className="cut-sm min-h-11 border border-ink/25 px-3 py-2 font-semibold hover:border-ink/60"
                      >
                        Éditer
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleActive(formation)}
                        className="min-h-11 px-3 py-2 font-semibold text-orange-deep hover:underline"
                      >
                        {formation.active ? 'Désactiver' : 'Réactiver'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {results.length === 0 ? (
            <div className="p-8 text-center">
              <p className="font-grotesk text-lg font-extrabold">Aucune formation trouvée.</p>
              <button type="button" onClick={() => setQuery('')} className="mt-3 min-h-11 font-semibold text-orange-deep hover:underline">
                Réinitialiser la recherche
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section id="formation-editor" className="cut mt-6 scroll-mt-5 border border-ink/20 bg-ivoire p-5 sm:p-7" aria-labelledby="formation-editor-title">
        <div className="flex flex-col gap-3 border-b border-ink/15 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet">Édition simulée</p>
            <h2 id="formation-editor-title" tabIndex={-1} className="mt-2 font-grotesk text-2xl font-extrabold outline-none">
              {selectedFormation.titre}
            </h2>
          </div>
          <span className="text-sm text-ink/50">ID : {selectedFormation.id}</span>
        </div>

        <form onSubmit={save} className="mt-6">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block md:col-span-2">
              <span className="font-grotesk text-sm font-extrabold">Titre *</span>
              <input
                required
                value={draft.titre}
                onChange={(event) => setDraft((current) => ({ ...current, titre: event.target.value }))}
                className={fieldClassName}
              />
            </label>

            <label className="block">
              <span className="font-grotesk text-sm font-extrabold">Thématique</span>
              <select
                value={draft.theme}
                onChange={(event) => setDraft((current) => ({ ...current, theme: event.target.value as Theme }))}
                className={fieldClassName}
              >
                {themes.map((theme) => <option key={theme}>{theme}</option>)}
              </select>
            </label>

            <label className="block">
              <span className="font-grotesk text-sm font-extrabold">Statut de diffusion</span>
              <select
                value={draft.active ? 'active' : 'inactive'}
                onChange={(event) => setDraft((current) => ({ ...current, active: event.target.value === 'active' }))}
                className={fieldClassName}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </label>

            <label className="block">
              <span className="font-grotesk text-sm font-extrabold">Durée indicative *</span>
              <input
                required
                value={draft.duree}
                onChange={(event) => setDraft((current) => ({ ...current, duree: event.target.value }))}
                className={fieldClassName}
              />
            </label>

            <label className="block">
              <span className="font-grotesk text-sm font-extrabold">Tarif indicatif *</span>
              <input
                required
                value={draft.tarifIndicatif}
                onChange={(event) => setDraft((current) => ({ ...current, tarifIndicatif: event.target.value }))}
                className={fieldClassName}
              />
            </label>

            <label className="block md:col-span-2">
              <span className="font-grotesk text-sm font-extrabold">Accroche *</span>
              <textarea
                required
                rows={4}
                value={draft.accroche}
                onChange={(event) => setDraft((current) => ({ ...current, accroche: event.target.value }))}
                className={`${fieldClassName} resize-y`}
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" className="cut-sm min-h-11 bg-orange px-5 py-3 font-semibold text-ink">
              Enregistrer la modification
            </button>
            <button
              type="button"
              onClick={() => setDraft(toDraft(selectedFormation))}
              className="cut-sm min-h-11 border border-ink/25 px-5 py-3 font-semibold hover:border-ink/60"
            >
              Annuler les changements
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
