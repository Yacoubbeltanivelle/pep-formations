import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Bolt } from '@/components/ui'
import { AdminToast } from './AdminToast'
import { useAdminDemo } from './AdminDemoProvider'

const adminLinks = [
  { to: '/admin', label: 'Tableau de bord', end: true },
  { to: '/admin/formations', label: 'Formations', end: false },
  { to: '/admin/sessions', label: 'Sessions', end: false },
  { to: '/admin/demandes', label: 'Demandes', end: false },
  { to: '/admin/parametres', label: 'Paramètres', end: false },
]

function AdminBrand() {
  return (
    <Link to="/admin" className="flex items-center gap-3" aria-label="PEP Admin — tableau de bord">
      <Bolt className="h-6 w-auto text-peche" />
      <span>
        <span className="block font-grotesk text-sm font-extrabold uppercase tracking-[0.12em] text-creme">
          PEP Admin
        </span>
        <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-creme/60">
          Espace fictif
        </span>
      </span>
    </Link>
  )
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { leaveDemo } = useAdminDemo()
  const navigate = useNavigate()

  const exitDemo = () => {
    leaveDemo()
    onNavigate?.()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="flex h-full min-h-0 flex-col bg-ink text-creme">
      <div className="border-b border-creme/15 px-5 py-5">
        <AdminBrand />
      </div>

      <nav aria-label="Navigation de l’administration" className="flex-1 overflow-y-auto px-3 py-5">
        <p className="px-3 pb-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-creme/50">
          Gérer la maquette
        </p>
        <ul className="space-y-1">
          {adminLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                onClick={onNavigate}
                className={({ isActive }) =>
                  [
                    'cut-sm flex min-h-11 items-center border px-4 py-3 text-sm font-semibold transition-colors',
                    isActive
                      ? 'border-peche/60 bg-creme/10 text-peche'
                      : 'border-transparent text-creme/75 hover:border-creme/20 hover:text-creme',
                  ].join(' ')
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-2 border-t border-creme/15 p-4">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex min-h-11 items-center px-3 text-sm font-semibold text-creme/70 hover:text-creme"
        >
          ← Voir le site public
        </Link>
        <button
          type="button"
          onClick={exitDemo}
          className="cut-sm min-h-11 w-full border border-creme/25 px-3 py-2.5 text-left text-sm font-semibold text-creme hover:border-creme/60"
        >
          Quitter la démo
        </button>
      </div>
    </div>
  )
}

export function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const restoreBurgerFocusRef = useRef(false)
  const { pathname } = useLocation()

  const closeMenuAndRestoreFocus = useCallback(() => {
    restoreBurgerFocusRef.current = true
    setMenuOpen(false)
  }, [])

  useEffect(() => {
    setMenuOpen(false)

    const frame = requestAnimationFrame(() => {
      const main = document.getElementById('admin-main')
      const heading = main?.querySelector<HTMLElement>('h1')
      ;(heading ?? main)?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    })

    return () => cancelAnimationFrame(frame)
  }, [pathname])

  useLayoutEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const background = backgroundRef.current
    const previousAriaHidden = background?.getAttribute('aria-hidden') ?? null
    const previousInert = background?.inert ?? false
    if (background) {
      background.inert = true
      background.setAttribute('aria-hidden', 'true')
    }

    const drawer = drawerRef.current
    const focusable = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    focusable?.[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenuAndRestoreFocus()
        return
      }

      if (event.key !== 'Tab' || !focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      if (background) {
        background.inert = previousInert
        if (previousAriaHidden === null) background.removeAttribute('aria-hidden')
        else background.setAttribute('aria-hidden', previousAriaHidden)
      }
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [closeMenuAndRestoreFocus, menuOpen])

  useLayoutEffect(() => {
    if (menuOpen || !restoreBurgerFocusRef.current) return

    restoreBurgerFocusRef.current = false
    const frame = requestAnimationFrame(() => burgerRef.current?.focus({ preventScroll: true }))
    return () => cancelAnimationFrame(frame)
  }, [menuOpen])

  return (
    <div className="min-h-screen bg-creme text-ink">
      <div ref={backgroundRef}>
        <a href="#admin-main" className="skip-link cut-sm">
          Aller au contenu de l’administration
        </a>

        <div className="border-b border-violet-deep bg-violet-deep px-4 py-2.5 text-center text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-creme sm:text-xs">
          ESPACE DÉMO — données fictives, rien n’est enregistré
        </div>

        <div className="lg:grid lg:min-h-[calc(100vh-2.5rem)] lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside className="sticky top-0 hidden h-[calc(100vh-2.5rem)] lg:block">
            <SidebarContent />
          </aside>

          <div className="min-w-0">
            <header className="sticky top-0 z-40 flex min-h-16 items-center justify-between border-b border-ink/15 bg-creme px-4 lg:hidden">
              <div className="flex items-center gap-2 font-grotesk text-sm font-extrabold uppercase tracking-[0.08em]">
                <Bolt className="h-4 w-auto text-orange" />
                PEP Admin
              </div>
              <button
                ref={burgerRef}
                type="button"
                aria-label="Ouvrir le menu d’administration"
                aria-expanded={menuOpen}
                aria-controls="admin-menu-mobile"
                onClick={() => setMenuOpen(true)}
                className="grid h-11 w-11 place-items-center border border-ink/25 text-xl"
              >
                ☰
              </button>
            </header>

            <main id="admin-main" tabIndex={-1} className="min-h-[70vh] outline-none">
              <Outlet />
            </main>
          </div>
        </div>

        <AdminToast />
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button
            type="button"
            aria-label="Fermer le menu d’administration"
            onClick={closeMenuAndRestoreFocus}
            className="absolute inset-0 bg-ink/60"
          />
          <aside
            ref={drawerRef}
            id="admin-menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de l’administration"
            className="relative h-full w-[min(86vw,20rem)]"
          >
            <button
              type="button"
              onClick={closeMenuAndRestoreFocus}
              className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center border border-creme/25 text-2xl text-creme"
              aria-label="Fermer le menu"
            >
              ×
            </button>
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      ) : null}

    </div>
  )
}
