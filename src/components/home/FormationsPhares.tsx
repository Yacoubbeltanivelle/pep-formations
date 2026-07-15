import { Button, FormationCard } from '@/components/ui'
import { useReveal } from '@/motion/useReveal'
import { formations } from '@/data/formations'

export function FormationsPhares() {
  const titleRef = useReveal<HTMLHeadingElement>()
  const phares = formations.slice(0, 4)

  return (
    <section className="mx-auto w-[min(100%-3rem,1400px)] py-20" aria-labelledby="phares-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2
          id="phares-title"
          ref={titleRef}
          aria-label="Les formations les plus demandées."
          className="display text-section title-signal"
        >
          Les formations
          <br />
          les plus demandées.
        </h2>
        <Button href="/formations" variant="ink">
          Tout le catalogue
        </Button>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {phares.map((f, i) => (
          <FormationCard key={f.id} formation={f} index={i} />
        ))}
      </div>
    </section>
  )
}
