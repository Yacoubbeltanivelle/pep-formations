import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { assetUrl } from '@/utils/assetUrl'

const links = [
  { to: '/formations', label: 'Formations' },
  { to: '/sessions', label: 'Sessions' },
  { to: '/entreprises', label: 'Entreprises' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

const ctaClasses = [
  'cut-sm group inline-flex items-center gap-2.5 bg-orange px-5 py-3',
  'font-sans text-[0.8rem] font-semibold leading-none text-ink',
  'transition-transform duration-300 hover:-translate-y-0.5',
].join(' ')

function DevisLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/contact" onClick={onClick} className={ctaClasses}>
      Demander un devis
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full bg-ink transition-[width] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:w-6"
      />
    </Link>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const burgerRef = useRef<HTMLButtonElement>(null)
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstMobileLinkRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      burgerRef.current?.focus()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <nav
      aria-label="Navigation principale"
      className="sticky top-0 z-50 border-b border-ink/20 bg-creme"
    >
      <div className="mx-auto flex min-h-20 w-[min(100%-3rem,1400px)] items-center justify-between gap-6">
        <Link to="/" aria-label="PEP Formations — accueil" className="block w-[clamp(160px,16vw,230px)]">
          <img
            src={assetUrl('brand/pep-logo-long.webp')}
            alt="PEP Formations et Conseils"
            width={1018}
            height={145}
            decoding="async"
            className="mix-blend-multiply"
          />
        </Link>

        <div className="hidden items-center gap-7 text-[0.8rem] font-semibold uppercase tracking-[0.08em] lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `border-b pb-1 transition-colors ${
                  isActive ? 'border-ink' : 'border-transparent hover:border-current'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <DevisLink />
          <Link
            to="/admin"
            className="normal-case tracking-normal text-ink/60 transition-colors hover:text-ink"
          >
            Admin · démo
          </Link>
        </div>

        <button
          ref={burgerRef}
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((current) => !current)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-ink/25 lg:hidden"
        >
          <span
            aria-hidden="true"
            className={`h-0.5 w-6 bg-ink transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span
            aria-hidden="true"
            className={`h-0.5 w-6 bg-ink transition-opacity ${open ? 'opacity-0' : ''}`}
          />
          <span
            aria-hidden="true"
            className={`h-0.5 w-6 bg-ink transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </div>

      <div
        id="menu-mobile"
        aria-hidden={!open}
        className={`${open ? 'block' : 'hidden'} border-t border-ink/15 bg-creme lg:hidden`}
      >
        <div className="mx-auto flex w-[min(100%-3rem,1400px)] flex-col py-4">
          {links.map((link, index) => (
            <NavLink
              key={link.to}
              ref={index === 0 ? firstMobileLinkRef : undefined}
              to={link.to}
              className={({ isActive }) =>
                `border-b border-ink/10 py-3 text-sm font-semibold uppercase tracking-[0.08em] ${
                  isActive ? 'text-orange-deep' : 'text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-5">
            <DevisLink onClick={() => setOpen(false)} />
            <Link to="/admin" className="text-xs text-ink/60 transition-colors hover:text-ink">
              Espace admin (démo)
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
