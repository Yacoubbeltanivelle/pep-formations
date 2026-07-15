import { Link } from 'react-router-dom'
import { Button } from '@/components/ui'

const links = [
  { to: '/formations', label: 'Formations' },
  { to: '/sessions', label: 'Sessions' },
  { to: '/entreprises', label: 'Entreprises' },
]

export function Nav() {
  return (
    <nav
      aria-label="Navigation principale"
      className="sticky top-0 z-50 border-b border-ink/20 bg-creme/90 backdrop-blur-sm"
    >
      <div className="mx-auto flex min-h-20 w-[min(100%-3rem,1400px)] items-center justify-between gap-6">
        <Link to="/" aria-label="PEP Formations — accueil" className="block w-[clamp(160px,16vw,230px)]">
          <img
            src="/brand/pep-logo-long.svg"
            alt="PEP Formations et Conseils"
            className="mix-blend-multiply"
          />
        </Link>
        <div className="hidden items-center gap-8 text-[0.8rem] font-semibold uppercase tracking-[0.08em] md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="border-b border-transparent pb-1 hover:border-current">
              {l.label}
            </Link>
          ))}
          <Button href="/contact" variant="orange" className="px-5 py-3 text-[0.8rem]">
            Demander un devis
          </Button>
        </div>
        <Button href="/contact" variant="orange" className="px-4 py-2.5 text-[0.75rem] md:hidden">
          Devis
        </Button>
      </div>
    </nav>
  )
}
