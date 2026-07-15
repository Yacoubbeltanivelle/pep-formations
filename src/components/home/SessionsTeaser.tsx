import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card } from '@/components/ui'
import { useReveal } from '@/motion/useReveal'
import { sessions } from '@/data/sessions'
import { formations } from '@/data/formations'

const moisFr = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
]
const joursFr = ['L', 'M', 'M', 'J', 'V', 'S', 'D']

function formationTitre(id: string) {
  return formations.find((f) => f.id === id)?.titre ?? id
}

export function SessionsTeaser() {
  const titleRef = useReveal<HTMLHeadingElement>()
  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()

  const sessionsByDay = useMemo(() => {
    const map = new Map<string, typeof sessions>()
    for (const s of sessions) {
      const list = map.get(s.date) ?? []
      list.push(s)
      map.set(s.date, list)
    }
    return map
  }, [])

  const firstSessionDay = useMemo(() => {
    const inMonth = sessions
      .filter((s) => s.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`))
      .sort((a, b) => a.date.localeCompare(b.date))
    return inMonth[0]?.date ?? null
  }, [year, month])

  const [selected, setSelected] = useState<string | null>(firstSessionDay)

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  // getDay(): 0 = dimanche → décalage lundi-premier
  const offset = (new Date(year, month, 1).getDay() + 6) % 7
  const selectedSessions = selected ? (sessionsByDay.get(selected) ?? []) : []

  return (
    <section className="mx-auto w-[min(100%-3rem,1400px)] py-20" aria-labelledby="sessions-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="sessions-title" ref={titleRef} className="display text-section title-signal">
          Prochaines
          <br />
          sessions.
        </h2>
        <Button href="/sessions" variant="ink">
          Tout le calendrier
        </Button>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[420px_1fr]">
        {/* Calendrier du mois courant */}
        <Card>
          <p className="font-grotesk text-xl font-extrabold">
            {moisFr[month]} {year}
          </p>
          <div className="mt-5 grid grid-cols-7 gap-1.5 text-center">
            {joursFr.map((j, i) => (
              <span key={i} className="pb-1 text-[0.65rem] font-semibold uppercase text-ink/40">
                {j}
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
              return (
                <button
                  key={iso}
                  type="button"
                  disabled={!has}
                  onClick={() => setSelected(iso)}
                  aria-pressed={isSelected}
                  aria-label={
                    has
                      ? `${day} ${moisFr[month]} — ${sessionsByDay.get(iso)!.length} session(s)`
                      : `${day} ${moisFr[month]} — aucune session`
                  }
                  className={[
                    'flex aspect-square flex-col items-center justify-center gap-0.5 text-sm',
                    isSelected
                      ? 'bg-orange font-semibold text-white'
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
                        isSelected ? 'bg-white' : 'bg-turquoise',
                      ].join(' ')}
                    />
                  )}
                </button>
              )
            })}
          </div>
          <p className="mt-4 border-t border-ink/15 pt-3 text-xs text-ink/60">
            Point turquoise = session ouverte. Sélectionne un jour pour voir le détail.
          </p>
        </Card>

        {/* Sessions du jour sélectionné */}
        <div aria-live="polite">
          {selectedSessions.length === 0 ? (
            <p className="border-l-4 border-ink/20 pl-5 text-ink/60">
              Sélectionne un jour marqué d'un point pour afficher ses sessions.
            </p>
          ) : (
            <ul className="space-y-4">
              {selectedSessions.map((s) => (
                <li
                  key={s.id}
                  className="cut-sm flex flex-wrap items-center justify-between gap-4 border border-ink/25 bg-ivoire p-5"
                >
                  <div>
                    <p className="font-grotesk font-extrabold">{formationTitre(s.formationId)}</p>
                    <p className="mt-1 text-sm text-ink/65">
                      {new Date(s.date + 'T00:00:00').toLocaleDateString('fr-FR', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                      })}{' '}
                      · {s.lieu}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge tone="turquoise">{s.placesRestantes} places</Badge>
                    <Link
                      to="/contact"
                      className="text-sm font-semibold text-orange hover:underline underline-offset-4"
                    >
                      Pré-réserver →
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
