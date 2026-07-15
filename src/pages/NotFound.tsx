import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { PulseLine } from '@/components/ui'

const primaryLinkClasses = [
  'cut-sm group inline-flex items-center gap-2.5 bg-orange px-6 py-3.5',
  'font-sans text-[0.95rem] font-semibold leading-none text-ink',
  'transition-transform duration-300 hover:-translate-y-0.5',
].join(' ')

const secondaryLinkClasses = [
  'cut-sm group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5',
  'font-sans text-[0.95rem] font-semibold leading-none text-creme',
  'transition-transform duration-300 hover:-translate-y-0.5',
].join(' ')

function LinkDot({ tone }: { tone: 'ink' | 'orange' }) {
  return (
    <span
      aria-hidden="true"
      className={`h-2 w-2 rounded-full transition-[width] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:w-6 ${
        tone === 'ink' ? 'bg-ink' : 'bg-orange'
      }`}
    />
  )
}

export default function NotFound() {
  return (
    <main className="aurora-solaire grain relative isolate grid min-h-[70svh] overflow-hidden bg-creme py-16 text-ink sm:py-24">
      <Seo
        title="Page introuvable (404)"
        description="La page demandée est introuvable. Retrouvez l’accueil, le catalogue des formations ou le formulaire de contact PEP Formations."
        noIndex
      />

      <div className="relative z-10 mx-auto grid w-[min(100%-3rem,1400px)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.7fr)] lg:gap-20">
        <section aria-labelledby="not-found-title">
          <p className="font-grotesk text-sm font-extrabold uppercase tracking-[0.2em] text-violet">
            Erreur 404 · page inconnue
          </p>
          <h1
            id="not-found-title"
            aria-label="Page introuvable."
            className="display title-signal mt-6 max-w-[9ch] text-[clamp(2.5rem,7vw,5rem)] leading-[0.9]"
          >
            Page
            <br />
            introuvable.
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Cette adresse ne mène à aucun contenu de la maquette. Vous pouvez reprendre votre
            parcours depuis l’accueil ou explorer les formations disponibles.
          </p>

          <nav aria-label="Liens de retour" className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/" className={primaryLinkClasses}>
              Retour à l’accueil
              <LinkDot tone="ink" />
            </Link>
            <Link to="/formations" className={secondaryLinkClasses}>
              Voir le catalogue
              <LinkDot tone="orange" />
            </Link>
            <Link
              to="/contact"
              className="font-semibold text-orange-deep underline-offset-4 transition-colors hover:underline"
            >
              Nous contacter →
            </Link>
          </nav>
        </section>

        <div
          aria-hidden="true"
          className="cut relative min-h-72 overflow-hidden border border-ink/25 bg-ink p-8 text-creme sm:min-h-96 sm:p-10"
        >
          <span className="display absolute -right-3 -top-5 text-[clamp(8rem,25vw,18rem)] leading-none text-creme/10">
            404
          </span>
          <div className="relative flex min-h-56 flex-col justify-end sm:min-h-80">
            <PulseLine className="w-full max-w-[280px] text-turquoise" />
            <span className="mt-6 border-t border-creme/20 pt-5 font-grotesk text-sm font-extrabold uppercase tracking-[0.16em] text-creme/70">
              Signal interrompu
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}
