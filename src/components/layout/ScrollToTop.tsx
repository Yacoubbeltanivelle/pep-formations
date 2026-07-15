import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

    if (previousPathname.current === pathname) return
    previousPathname.current = pathname

    const frame = requestAnimationFrame(() => {
      const routeHeading = document.querySelector<HTMLElement>('#main-content h1')
      const routeMain = document.querySelector<HTMLElement>('#main-content main')
      const target = routeHeading ?? routeMain ?? document.getElementById('main-content')

      if (!target) return

      const hadTabIndex = target.hasAttribute('tabindex')
      if (!hadTabIndex) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })

      if (!hadTabIndex) {
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return null
}
