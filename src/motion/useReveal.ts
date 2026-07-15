import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/motion/LenisProvider'

gsap.registerPlugin(ScrollTrigger)

interface RevealOptions {
  delay?: number
  y?: number
}

/**
 * Reveal A3 « blur cinématique » : flou 14px + zoom 1.06 + opacité 0 → net.
 * Déclenché quand l'élément entre à 80% du viewport, une seule fois.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(options: RevealOptions = {}) {
  const ref = useRef<T>(null)
  const { delay = 0, y = 0 } = options

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    const tween = gsap.fromTo(
      el,
      { opacity: 0, filter: 'blur(14px)', scale: 1.06, y },
      {
        opacity: 1,
        filter: 'blur(0px)',
        scale: 1,
        y: 0,
        duration: 1,
        delay,
        ease: 'power3.out',
        clearProps: 'filter,transform',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      },
    )

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [delay, y])

  return ref
}
