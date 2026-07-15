import { Link } from 'react-router-dom'

const navLinks = [
  { to: '/formations', label: 'Formations' },
  { to: '/sessions', label: 'Sessions' },
  { to: '/entreprises', label: 'Entreprises' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact & devis' },
  { to: '/mentions-legales', label: 'Mentions légales' },
  { to: '/confidentialite', label: 'Confidentialité' },
]

export function Footer() {
  return (
    <footer className="border-t border-creme/15 bg-ink text-creme">
      <div className="mx-auto grid w-[min(100%-3rem,1400px)] gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-grotesk text-xl font-extrabold">PEP Formations et Conseils</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-creme/60">
            Formations sécurité au travail pour entreprises et particuliers, partout en France.
          </p>
        </div>
        <nav aria-label="Liens de bas de page" className="flex flex-col gap-2.5 text-sm">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="w-fit text-creme/75 hover:text-creme">
              {l.label}
            </Link>
          ))}
        </nav>
        <address className="text-sm not-italic leading-relaxed text-creme/75">
          61 Rue de Lyon, 75012 Paris
          <br />
          <a href="tel:+33652831877" className="hover:text-creme">
            06 52 83 18 77
          </a>
          <br />
          <a href="mailto:contact@pepformation.com" className="hover:text-creme">
            contact@pepformation.com
          </a>
          <br />
          <span className="text-creme/45">SIRET 992 057 174 00011</span>
        </address>
      </div>
      <div className="border-t border-creme/10">
        <p className="mx-auto w-[min(100%-3rem,1400px)] py-4 text-xs text-creme/40">
          © {new Date().getFullYear()} PEP Formations — Maquette de démonstration (V0).
        </p>
      </div>
    </footer>
  )
}
