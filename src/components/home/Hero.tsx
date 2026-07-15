import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { Button, Kicker, Badge } from '@/components/ui'
import { prefersReducedMotion } from '@/motion/LenisProvider'
import { assetUrl } from '@/utils/assetUrl'

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        yPercent: 115,
        rotate: 1.5,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power4.out',
      })
      gsap.from('.hero-fade', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.4,
        ease: 'power3.out',
      })
      gsap.from('.hero-visual', {
        opacity: 0,
        filter: 'blur(14px)',
        scale: 1.06,
        duration: 1.1,
        delay: 0.3,
        ease: 'power3.out',
        clearProps: 'filter,transform',
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <header ref={rootRef} className="aurora-solaire relative overflow-hidden border-b border-ink/20">
      <div className="relative z-10 mx-auto grid w-[min(100%-3rem,1400px)] items-start gap-10 py-14 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:items-center lg:py-14 xl:py-16">
        <div>
          <div className="hero-fade">
            <Kicker>Organisme de formation — Sécurité au travail</Kicker>
          </div>
          <h1 className="display text-hero mt-8" aria-label="Former des réflexes. Pas des slogans.">
            <span className="block overflow-hidden pt-1">
              <span className="hero-line block">Former des réflexes.</span>
            </span>
            <span className="mt-2 block overflow-hidden pt-1">
              <span className="hero-line title-signal block w-fit">Pas des slogans.</span>
            </span>
          </h1>
          <p className="hero-fade mt-8 max-w-xl text-lg leading-relaxed text-ink/75">
            Des formations sécurité au travail conçues selon les référentiels applicables, avec
            une pédagogie claire et concrète — pour les entreprises comme pour les particuliers.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-4">
            <Button href="/formations" variant="orange">
              Explorer le catalogue
            </Button>
            <Button href="/sessions" variant="outline">
              Voir les sessions
            </Button>
          </div>
        </div>

        <figure className="hero-visual relative hidden lg:block">
          <img
            src={assetUrl('images/formation-extincteur.webp')}
            alt="Stagiaire éteignant un feu réel avec un extincteur lors d'un exercice"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="cut h-[clamp(430px,58vh,560px)] w-full border border-ink/25 object-cover"
          />
          <figcaption className="absolute bottom-4 left-4">
            <Badge tone="ink">Exercice sur feu réel</Badge>
          </figcaption>
        </figure>
      </div>
    </header>
  )
}
