import { useId, useState } from 'react'
import type { ProgrammeModule } from '@/data/types'

export function Accordion({ items }: { items: ProgrammeModule[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(items.length > 0 ? 0 : null)
  const baseId = useId()

  return (
    <div className="cut-sm divide-y divide-ink/15 border border-ink/25 bg-ivoire">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${baseId}-button-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div key={`${item.titre}-${index}`}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="font-grotesk flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-extrabold transition-colors hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange"
              >
                <span>{item.titre}</span>
                <span aria-hidden="true" className="text-xl leading-none text-orange">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 pb-5"
              >
                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/75">
                  {item.points.map((point, pointIndex) => (
                    <li key={`${point}-${pointIndex}`}>{point}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
