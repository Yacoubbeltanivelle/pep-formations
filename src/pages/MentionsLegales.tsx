import { Seo } from '@/components/Seo'

export default function MentionsLegales() {
  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title="Mentions légales"
        description="Mentions légales de la maquette de démonstration PEP Formations et Conseils, sans valeur contractuelle."
      />
      <div className="mx-auto w-[min(100%-3rem,1400px)] max-w-prose py-16">
        {/* Maquette banner */}
        <div
          role="note"
          className="cut-sm border border-orange/40 bg-orange/5 px-5 py-3 text-sm font-semibold text-orange-deep mb-10"
        >
          Contenu type — maquette de démonstration. Ces mentions légales ne constituent pas un
          document officiel.
        </div>

        <h1 className="display title-signal text-4xl">Mentions légales.</h1>

        <section aria-labelledby="ml-editeur">
          <h2 id="ml-editeur" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Éditeur du site
          </h2>
          <address className="not-italic text-ink/70 leading-relaxed">
            PEP Formations et Conseils
            <br />
            61 Rue de Lyon, 75012 Paris
            <br />
            SIRET : 992 057 174 00011
            <br />
            Tél. :{' '}
            <a href="tel:+33652831877" className="text-orange-deep hover:underline">
              06 52 83 18 77
            </a>
            <br />
            Email :{' '}
            <a href="mailto:contact@pepformation.com" className="text-orange-deep hover:underline">
              contact@pepformation.com
            </a>
          </address>
        </section>

        <section aria-labelledby="ml-direction">
          <h2 id="ml-direction" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Directeur de la publication
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Le représentant légal de PEP Formations et Conseils (mention de démonstration).
          </p>
        </section>

        <section aria-labelledby="ml-hebergement">
          <h2 id="ml-hebergement" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Hébergement
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Ce site est hébergé par un prestataire tiers (mention générique — maquette).
          </p>
        </section>

        <section aria-labelledby="ml-propriete">
          <h2 id="ml-propriete" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Propriété intellectuelle
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Le contenu de ce site (textes, images, structure) est fourni à titre illustratif dans
            le cadre d'une maquette de démonstration. Toute reproduction à des fins commerciales
            est interdite.
          </p>
        </section>

        <section aria-labelledby="ml-responsabilite">
          <h2 id="ml-responsabilite" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Responsabilité
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Ce site est une maquette et ne saurait engager la responsabilité de PEP Formations et
            Conseils. Les informations présentées sont fictives et uniquement illustratives.
          </p>
        </section>

        <div className="mt-16 border-t border-ink/15 pt-6 text-xs text-ink/60">
          Page générée dans le cadre d'une maquette de démonstration navigable — aucune valeur
          juridique.
        </div>
      </div>
    </main>
  )
}
