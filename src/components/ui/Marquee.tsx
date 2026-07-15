import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion } from '@/motion/LenisProvider'
import { Bolt } from '@/components/ui/Bolt'

/** Bande défilante en boucle infinie (thématiques, certifications…) */
export function Marquee({
  items,
  reverse = false,
  className = '',
}: {
  items: string[]
  reverse?: boolean
  className?: string
}) {
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track || prefersReducedMotion()) return

    const tween = gsap.to(track, {
      xPercent: reverse ? 50 : -50,
      duration: 28,
      ease: 'none',
      repeat: -1,
    })
    return () => {
      tween.kill()
    }
  }, [reverse])

  const content = [...items, ...items]

  return (
    <div className={['overflow-hidden whitespace-nowrap', className].join(' ')} aria-hidden="true">
      <div ref={trackRef} className="inline-flex w-max items-center gap-8 will-change-transform">
        {content.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-8 font-display text-2xl font-bold uppercase tracking-tight">
            {item}
            <Bolt className="h-4 w-auto text-orange/70" />
          </span>
        ))}
      </div>
    </div>
  )
}
