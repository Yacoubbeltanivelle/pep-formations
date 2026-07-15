import { Seo } from '@/components/Seo'

export default function Confidentialite() {
  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title="Politique de confidentialité"
        description="Politique de confidentialité de la maquette PEP Formations : aucune donnée, aucun cookie et aucun suivi ne sont réellement collectés."
      />
      <div className="mx-auto w-[min(100%-3rem,1400px)] max-w-prose py-16">
        {/* Maquette banner */}
        <div
          role="note"
          className="cut-sm border border-orange/40 bg-orange/5 px-5 py-3 text-sm font-semibold text-orange-deep mb-10"
        >
          Contenu type — maquette de démonstration. Cette politique de confidentialité ne
          constitue pas un document officiel.
        </div>

        <h1 className="display title-signal max-w-full text-[clamp(1.65rem,8vw,2.25rem)] leading-none [overflow-wrap:anywhere]">
          Politique de confidentialité.
        </h1>

        <section aria-labelledby="rgpd-responsable">
          <h2 id="rgpd-responsable" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Responsable du traitement
          </h2>
          <p className="text-ink/70 leading-relaxed">
            PEP Formations et Conseils, SIRET 992 057 174 00011 (mention illustrative).
          </p>
        </section>

        <section aria-labelledby="rgpd-donnees">
          <h2 id="rgpd-donnees" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Données collectées
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Ce site est une maquette de démonstration.{' '}
            <strong>
              Aucune donnée personnelle n'est réellement collectée, transmise ni stockée.
            </strong>{' '}
            Les formulaires sont purement simulés : les saisies ne quittent pas votre navigateur
            et sont abandonnées à la fermeture de la page.
          </p>
        </section>

        <section aria-labelledby="rgpd-cookies">
          <h2 id="rgpd-cookies" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Cookies
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Aucun cookie de traçage, de mesure d'audience ni de ciblage publicitaire n'est
            déposé sur ce site. Il s'agit d'une maquette sans analytics ni tracking.
          </p>
        </section>

        <section aria-labelledby="rgpd-droits">
          <h2 id="rgpd-droits" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Droits RGPD
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Dans un contexte réel, vous disposeriez des droits d'accès, de rectification, de
            suppression et de portabilité de vos données, ainsi que du droit d'opposition et de
            limitation du traitement. Pour exercer ces droits, le contact serait :{' '}
            <a href="mailto:contact@pepformation.com" className="text-orange-deep hover:underline">
              contact@pepformation.com
            </a>
          </p>
        </section>

        <section aria-labelledby="rgpd-conservation">
          <h2 id="rgpd-conservation" className="font-grotesk font-extrabold text-xl mt-10 mb-3">
            Durée de conservation
          </h2>
          <p className="text-ink/70 leading-relaxed">
            Aucune donnée n'est conservée (maquette). Dans un contexte réel, les durées de
            conservation seraient précisées en fonction de la finalité de chaque traitement,
            conformément aux recommandations de la CNIL.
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
