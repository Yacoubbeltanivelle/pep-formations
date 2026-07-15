import { Link } from 'react-router-dom'
import type { Formation } from '@/data/types'
import { useReveal } from '@/motion/useReveal'
import { Badge } from './Badge'

export function FormationCard({
  formation,
  index = 0,
}: {
  formation: Formation
  index?: number
}) {
  const ref = useReveal<HTMLElement>({ delay: index * 0.08 })

  return (
    <article ref={ref} className="cut group flex flex-col border border-ink/25 bg-ivoire">
      <div className="h-48 overflow-hidden">
        <img
          src={formation.image}
          alt={formation.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2">
          <Badge>{formation.theme}</Badge>
          <Badge tone="violet">{formation.modalites.join(' / ')}</Badge>
        </div>
        <h3 className="font-grotesk mt-4 text-lg font-extrabold leading-snug">
          {formation.titre}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">{formation.accroche}</p>
        <div className="mt-auto flex items-center justify-between border-t border-ink/15 pt-4 text-sm">
          <span className="text-ink/70">⏱ {formation.duree}</span>
          <Link
            to={`/formations/${formation.slug}`}
            className="font-semibold text-orange-deep hover:underline underline-offset-4"
          >
            Voir la fiche →
          </Link>
        </div>
      </div>
    </article>
  )
}
