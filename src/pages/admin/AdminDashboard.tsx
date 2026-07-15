import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { useAdminDemo } from '@/components/admin/AdminDemoProvider'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export default function AdminDashboard() {
  const { formations, sessions, leads } = useAdminDemo()
  const activeFormations = formations.filter((formation) => formation.active)
  const pendingLeads = leads.filter((lead) => lead.statut === 'nouveau')
  const fillRate = Math.round(
    sessions.reduce(
      (total, session) => total + ((session.capacite - session.placesRestantes) / session.capacite) * 100,
      0,
    ) / Math.max(sessions.length, 1),
  )

  const themeCounts = activeFormations.map((formation) => ({
    label: formation.theme,
    count: sessions.filter((session) => session.formationId === formation.id).length,
  }))
  const groupedThemes = Array.from(
    themeCounts.reduce((map, item) => map.set(item.label, (map.get(item.label) ?? 0) + item.count), new Map<string, number>()),
  ).map(([label, count]) => ({ label, count }))
  const maxThemeCount = Math.max(...groupedThemes.map((item) => item.count), 1)
  const latestLeads = [...leads].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4)

  const kpis = [
    {
      label: 'Formations actives',
      value: activeFormations.length,
      note: `${formations.length} formation${formations.length !== 1 ? 's' : ''} dans la démo`,
    },
    { label: 'Sessions à venir', value: sessions.length, note: 'Données locales de la démo' },
    { label: 'Demandes en attente', value: pendingLeads.length, note: 'Statut « nouveau »' },
    { label: 'Taux de remplissage', value: `${fillRate}%`, note: 'Calculé sur les sessions simulées' },
  ]

  return (
    <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
      <Seo title="Tableau de bord admin — démo" noIndex />

      <header className="flex flex-col gap-4 border-b border-ink/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet">Vue d’ensemble</p>
          <h1 tabIndex={-1} className="display title-signal mt-3 text-section outline-none">Tableau de bord.</h1>
          <p className="mt-3 text-sm text-ink/60">Indicateurs entièrement illustratifs — maquette de démonstration.</p>
        </div>
        <Link to="/admin/demandes" className="cut-sm inline-flex min-h-11 items-center bg-orange px-5 py-3 font-semibold text-ink">
          Voir les demandes
        </Link>
      </header>

      <section
        aria-label="Indicateurs principaux"
        className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {kpis.map((kpi) => (
          <article key={kpi.label} className="cut-sm min-w-0 border border-ink/20 bg-ivoire p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/65">{kpi.label}</p>
            <p className="mt-4 font-grotesk text-4xl font-extrabold text-ink">{kpi.value}</p>
            <p className="mt-2 text-sm text-ink/65">{kpi.note}</p>
          </article>
        ))}
      </section>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <section className="cut-sm min-w-0 border border-ink/20 bg-ivoire p-5 sm:p-6" aria-labelledby="activity-title">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet">Activité</p>
              <h2 id="activity-title" className="mt-2 font-grotesk text-xl font-extrabold">Sessions par thématique</h2>
            </div>
            <span className="text-xs text-ink/65">Illustratif</span>
          </div>
          <div className="mt-7 space-y-4">
            {groupedThemes.map((item, index) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                  <span className="font-semibold">{item.label}</span>
                  <span className="tabular-nums text-ink/60">{item.count}</span>
                </div>
                <div className="h-3 border border-ink/15 bg-creme" aria-hidden="true">
                  <div
                    className={index % 2 === 0 ? 'h-full bg-turquoise' : 'h-full bg-violet'}
                    style={{ width: `${(item.count / maxThemeCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cut-sm min-w-0 border border-ink/20 bg-ivoire p-5 sm:p-6" aria-labelledby="leads-title">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet">Boîte de réception</p>
              <h2 id="leads-title" className="mt-2 font-grotesk text-xl font-extrabold">Dernières demandes</h2>
            </div>
            <Link to="/admin/demandes" className="text-sm font-semibold text-orange-deep hover:underline">Tout voir</Link>
          </div>
          <ul className="mt-5 divide-y divide-ink/10">
            {latestLeads.map((lead) => {
              const formation = formations.find((item) => item.id === lead.formationId)
              return (
                <li key={lead.id} className="py-4 first:pt-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-grotesk font-extrabold">{lead.nom}</p>
                      <p className="mt-1 truncate text-sm text-ink/60">{formation?.titre ?? 'Formation non précisée'}</p>
                    </div>
                    <span className={lead.statut === 'nouveau' ? 'border border-turquoise/60 px-2 py-1 text-[0.65rem] font-bold uppercase text-[#177E74]' : 'border border-ink/20 px-2 py-1 text-[0.65rem] font-bold uppercase text-ink/65'}>
                      {lead.statut}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-ink/65">{dateFormatter.format(new Date(`${lead.date}T12:00:00`))}</p>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </div>
  )
}
