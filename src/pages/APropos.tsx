import { Seo } from '@/components/Seo'
import {
  Badge,
  Button,
  Counter,
  GlassCard,
  Kicker,
  SectionPanel,
} from '@/components/ui'
import { formateurs } from '@/data/formateurs'
import { assetUrl } from '@/utils/assetUrl'

export default function APropos() {
  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title="À propos"
        description="Découvrez l'organisme de formation PEP Formations et Conseils, son équipe fictive, ses valeurs et sa certification Qualiopi illustrative (maquette de démonstration)."
      />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="apropos-title"
        className="aurora-solaire relative isolate overflow-hidden border-b border-ink/20"
      >
        <div className="mx-auto grid w-[min(100%-3rem,1400px)] gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.7fr)] lg:items-end lg:py-28">
          <div>
            <Kicker>À propos</Kicker>
            <h1
              id="apropos-title"
              aria-label="PEP Formations & Conseils."
              className="display title-signal mt-7 text-[clamp(2.35rem,7vw,5.25rem)] leading-[0.9]"
            >
              PEP Formations
              <br />
              &amp; Conseils.
            </h1>
            <p className="mt-7 max-w-xl font-grotesk text-ink/70">
              Organisme de formation spécialisé en sécurité au travail, basé à Paris.
            </p>
          </div>

          <div className="cut overflow-hidden border border-ink/20">
            <img
              src={assetUrl('images/apropos-equipe.webp')}
              alt="L'équipe PEP Formations (illustration fictive)"
              width={1600}
              height={1200}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full object-cover max-h-80 lg:max-h-none lg:h-72"
            />
          </div>
        </div>
      </section>

      {/* ── Mission ───────────────────────────────────────────────────── */}
      <section
        aria-labelledby="mission-title"
        className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20"
      >
        <div className="max-w-prose">
          <Kicker>Notre mission</Kicker>
          <h2
            id="mission-title"
            className="mt-4 font-grotesk font-extrabold text-xl"
          >
            Prévenir les risques, former les équipes.
          </h2>
          <p className="mt-4 leading-relaxed text-ink/70">
            Nous accompagnons les entreprises et les particuliers dans la maîtrise des risques
            professionnels, en combinant rigueur pédagogique et connaissance du terrain. Chaque
            programme est pensé à partir des situations de travail réelles de nos stagiaires, pour
            que les apprentissages se traduisent en réflexes durables.
          </p>
          <p className="mt-4 leading-relaxed text-ink/70">
            Basés à Paris, nous intervenons en Île-de-France et au-delà, aussi bien dans vos
            locaux que dans les nôtres. Notre offre couvre les grandes thématiques de la sécurité
            au travail : incendie, secourisme, travail en hauteur, habilitations électriques,
            gestes et postures.
          </p>
        </div>
      </section>

      {/* ── Valeurs ───────────────────────────────────────────────────── */}
      <section
        aria-labelledby="valeurs-title"
        className="border-t border-b border-ink/15 bg-ivoire py-16 sm:py-20"
      >
        <div className="mx-auto w-[min(100%-3rem,1400px)]">
          <Kicker>Ce qui nous guide</Kicker>
          <h2
            id="valeurs-title"
            className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95]"
          >
            Nos valeurs.
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                titre: 'Rigueur pédagogique',
                texte:
                  'Chaque contenu est construit à partir des référentiels en vigueur et régulièrement mis à jour.',
              },
              {
                titre: 'Ancrage terrain',
                texte:
                  "Nos formateurs s'appuient sur des situations de travail réelles pour ancrer les apprentissages.",
              },
              {
                titre: 'Proximité',
                texte:
                  'Une équipe disponible avant, pendant et après la formation pour répondre à vos questions.',
              },
              {
                titre: 'Accessibilité',
                texte:
                  'Des parcours ouverts à tous les publics, avec des adaptations possibles selon les besoins.',
              },
            ].map((valeur) => (
              <GlassCard key={valeur.titre} className="p-6 flex flex-col gap-3">
                <h3 className="font-grotesk font-extrabold text-base">{valeur.titre}</h3>
                <p className="text-sm leading-relaxed text-ink/70">{valeur.texte}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formateurs ────────────────────────────────────────────────── */}
      <section
        aria-labelledby="formateurs-title"
        className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20"
      >
        <Kicker>L'équipe pédagogique</Kicker>
        <h2
          id="formateurs-title"
          className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95]"
        >
          Nos formateurs.
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {formateurs.map((f) => (
            <article
              key={f.id}
              className="cut border border-ink/25 bg-ivoire p-6 flex flex-col gap-4"
            >
              <div className="cut overflow-hidden border border-ink/15 h-20 w-20">
                <img
                  src={f.photo}
                  alt={f.photoAlt}
                  width={80}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-grotesk font-extrabold">{f.nom}</p>
                <p className="text-sm text-ink/65 mt-0.5">{f.role}</p>
              </div>
              <p className="text-sm leading-relaxed text-ink/65 flex-1">{f.bio}</p>
              <div className="flex flex-wrap gap-2">
                {f.specialites.map((s) => (
                  <Badge key={s} tone="ink">
                    {s}
                  </Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink/60">
          Profils et portraits entièrement fictifs — maquette de démonstration.
        </p>
      </section>

      {/* ── Qualiopi ──────────────────────────────────────────────────── */}
      <section
        aria-labelledby="qualiopi-title"
        className="border-t border-ink/15 bg-ivoire py-16 sm:py-20"
      >
        <div className="mx-auto w-[min(100%-3rem,1400px)]">
          <div className="cut border border-violet/30 bg-violet/5 p-6 sm:p-8 max-w-2xl">
            <div className="flex items-start gap-4">
              <div
                aria-hidden="true"
                className="cut-sm border border-violet/40 bg-violet/10 px-3 py-2 font-grotesk font-extrabold text-violet text-sm shrink-0"
              >
                Q
              </div>
              <div>
                <h2
                  id="qualiopi-title"
                  className="font-grotesk font-extrabold text-lg"
                >
                  Certification Qualiopi
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  <strong>Certification fictive et illustrative — maquette de démonstration.</strong>{' '}
                  Dans un contexte réel, PEP Formations et Conseils détiendrait la certification
                  Qualiopi pour ses actions de formation, conformément aux exigences du référentiel
                  national qualité.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  La certification Qualiopi est obligatoire pour accéder aux financements publics
                  et mutualisés (OPCO, CPF, Pôle emploi...). Elle atteste de la qualité du
                  processus de formation.
                </p>
                <div
                  role="note"
                  className="cut-sm border border-violet/30 bg-violet/8 mt-4 px-4 py-2.5 text-xs font-semibold text-violet/80"
                >
                  Certificat illustratif — aucune valeur légale. Ce site est une maquette.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Chiffres ──────────────────────────────────────────────────── */}
      <SectionPanel tone="ink">
        <div className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20">
          <Kicker dark>En chiffres</Kicker>
          <h2 className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95] text-creme">
            PEP en quelques repères.
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <span className="display text-[clamp(3rem,8vw,5rem)] leading-none text-turquoise">
                <Counter to={8} />
              </span>
              <p className="font-grotesk font-extrabold text-creme">ans d'expérience</p>
              <p className="text-sm text-creme/60">(illustratif)</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="display text-[clamp(3rem,8vw,5rem)] leading-none text-turquoise">
                <Counter to={4} />
              </span>
              <p className="font-grotesk font-extrabold text-creme">formateurs spécialisés</p>
              <p className="text-sm text-creme/60">(illustratif)</p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="display text-[clamp(3rem,8vw,5rem)] leading-none text-turquoise">
                <Counter to={6} />
              </span>
              <p className="font-grotesk font-extrabold text-creme">thématiques couvertes</p>
              <p className="text-sm text-creme/60">(indicatif)</p>
            </div>
          </div>

          <p className="mt-10 text-sm text-creme/60">
            Données fictives — maquette de démonstration.
          </p>
        </div>
      </SectionPanel>

      {/* ── Coordonnées ───────────────────────────────────────────────── */}
      <section
        aria-labelledby="coordonnees-title"
        className="mx-auto w-[min(100%-3rem,1400px)] py-16 sm:py-20"
      >
        <Kicker>Nous contacter</Kicker>
        <h2
          id="coordonnees-title"
          className="display title-signal mt-4 text-[clamp(1.8rem,4vw,3rem)] leading-[0.95]"
        >
          Coordonnées.
        </h2>

        <div className="mt-8 flex flex-wrap gap-8">
          <address className="not-italic flex flex-col gap-3 text-sm text-ink/70 cut border border-ink/25 bg-ivoire p-6 min-w-[260px]">
            <p className="font-grotesk font-extrabold text-ink mb-1">PEP Formations et Conseils</p>
            <span>61 Rue de Lyon, 75012 Paris</span>
            <a href="tel:+33652831877" className="text-orange-deep hover:underline">
              06 52 83 18 77
            </a>
            <a href="mailto:contact@pepformation.com" className="text-orange-deep hover:underline">
              contact@pepformation.com
            </a>
            <span className="text-ink/60 text-xs mt-1">SIRET 992 057 174 00011</span>
          </address>

          <div className="flex flex-col gap-4 justify-between">
            <p className="text-ink/65 leading-relaxed max-w-sm">
              Pour cette maquette, la plage de disponibilité est indiquée du lundi au vendredi,
              de 9 h à 18 h (horaires fictifs). Pour toute demande de devis ou d'information,
              utilisez notre formulaire de contact.
            </p>
            <Button variant="orange" href="/contact">
              Demander un devis
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
