import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/motion/LenisProvider'

gsap.registerPlugin(ScrollTrigger)

/** Compteur animé au scroll (ex: 1250 → « 1 250+ ») */
export function Counter({
  to,
  suffix = '',
  className = '',
}: {
  to: number
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const format = (v: number) => Math.round(v).toLocaleString('fr-FR') + suffix

    if (prefersReducedMotion()) {
      el.textContent = format(to)
      return
    }

    const state = { value: 0 }
    const tween = gsap.to(state, {
      value: to,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = format(state.value)
      },
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [to, suffix])

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  )
}
