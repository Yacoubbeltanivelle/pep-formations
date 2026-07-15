import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion } from '@/motion/LenisProvider'

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  useEffect(() => {
    if (prefersReducedMotion()) return

    const main = document.querySelector<HTMLElement>('main')
    if (!main) return

    const animation = main.animate(
      [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: 400,
        easing: 'ease-out',
        fill: 'both',
      },
    )

    return () => animation.cancel()
  }, [pathname])

  return <>{children}</>
}
