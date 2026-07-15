import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@/styles/direction-tafa.css'
import { Seo } from '@/components/Seo'
import { assetUrl } from '@/utils/assetUrl'

gsap.registerPlugin(ScrollTrigger)

type TreatmentCode = 'M1' | 'M2' | 'M3' | 'M4'

const treatments: Array<{
  code: TreatmentCode
  name: string
  principle: string
  detail: string
  recommended?: boolean
}> = [
  {
    code: 'M1',
    name: 'Découpe',
    principle: 'Le rythme vient de la coupe.',
    detail: 'Deux lignes franches, une césure oblique et aucun mot coloré.',
  },
  {
    code: 'M2',
    name: 'Signal',
    principle: 'La hiérarchie devient signalétique.',
    detail: 'Une barre structure la lecture comme un repère de sécurité.',
    recommended: true,
  },
  {
    code: 'M3',
    name: 'Échelle',
    principle: 'Le sens passe par la proportion.',
    detail: 'Le mot principal prend le volume, sans changer de couleur.',
  },
  {
    code: 'M4',
    name: 'Impulsion',
    principle: 'La marque traverse la phrase.',
    detail: 'L’onde PEP s’insère dans la composition en monochrome.',
  },
]

const marqueeItems = [
  'Sauveteur secouriste du travail',
  'Habilitation électrique',
  'Équipier de première intervention',
  'Gestes et postures',
]

const manifesto =
  'Une typographie forte ne souligne pas un mot avec une couleur. Elle organise la tension, le rythme et la lecture.'

function PulseLine({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 26h54l10-10 12 25 18-39 18 37 12-23 11 10h81"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}

function TreatmentSample({ code }: { code: TreatmentCode }) {
  if (code === 'M1') {
    return (
      <div className="tafa-sample tafa-sample--cut" aria-label="La sécurité se prépare.">
        <span>LA SÉCURITÉ</span>
        <span>SE PRÉPARE.</span>
      </div>
    )
  }

  if (code === 'M2') {
    return (
      <div className="tafa-sample tafa-sample--signal" aria-label="La sécurité se prépare.">
        <span>LA SÉCURITÉ</span>
        <span>SE PRÉPARE.</span>
      </div>
    )
  }

  if (code === 'M3') {
    return (
      <div className="tafa-sample tafa-sample--scale" aria-label="La sécurité se prépare.">
        <span className="tafa-sample-small">LA</span>
        <span className="tafa-sample-large">SÉCURITÉ</span>
        <span className="tafa-sample-tail">SE PRÉPARE.</span>
      </div>
    )
  }

  return (
    <div className="tafa-sample tafa-sample--impulse" aria-label="La sécurité se prépare.">
      <span>LA SÉCURITÉ</span>
      <span className="tafa-sample-wave">
        <PulseLine />
      </span>
      <span>SE PRÉPARE.</span>
    </div>
  )
}

export default function DirectionTAFA() {
  const rootRef = useRef<HTMLElement>(null)
  const comparisonRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<TreatmentCode>('M2')
  const [selected, setSelected] = useState<TreatmentCode>('M2')
  const [copyMessage, setCopyMessage] = useState('Code prêt à copier : TA-FA-M2')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const context = gsap.context(() => {
      gsap.from('.tafa-hero-line', {
        yPercent: 115,
        rotate: 1.8,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power4.out',
      })

      gsap.from('.tafa-hero-support > *', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.35,
        ease: 'power3.out',
      })

      gsap.fromTo(
        '.tafa-manifesto-word',
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.035,
          ease: 'none',
          scrollTrigger: {
            trigger: '.tafa-manifesto-copy',
            start: 'top 78%',
            end: 'bottom 45%',
            scrub: true,
          },
        },
      )

      gsap.from('.tafa-shape-card', {
        y: 70,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.tafa-shape-grid',
          start: 'top 78%',
        },
      })
    }, root)

    const media = gsap.matchMedia()
    media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      if (!comparisonRef.current || !pinRef.current) return
      const pin = ScrollTrigger.create({
        trigger: comparisonRef.current,
        endTrigger: '.tafa-accordion',
        start: 'top top+=96',
        end: 'bottom bottom-=120',
        pin: pinRef.current,
        pinSpacing: false,
        anticipatePin: 1,
      })
      return () => pin.kill()
    })

    return () => {
      media.revert()
      context.revert()
    }
  }, [])

  async function chooseTreatment(code: TreatmentCode) {
    const fullCode = `TA-FA-${code}`
    setActive(code)
    setSelected(code)
    try {
      await navigator.clipboard.writeText(fullCode)
      setCopyMessage(`Copié : ${fullCode}`)
    } catch {
      setCopyMessage(`Code sélectionné : ${fullCode}`)
    }
  }

  function focusTitleOptions() {
    const section = comparisonRef.current
    if (!section) return

    section.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
    section.focus({ preventScroll: true })
  }

  return (
    <main ref={rootRef} className="tafa-page">
      <Seo
        title="Planche de direction TA-FA"
        description="Planche de référence de la direction artistique TA-FA-M2 de PEP Formations."
        noIndex
      />
      <button type="button" className="tafa-skip" onClick={focusTitleOptions}>
        Aller aux propositions
      </button>

      <nav className="tafa-nav tafa-shell" aria-label="Navigation de la planche de direction">
        <Link to="/" className="tafa-brand" aria-label="PEP Formations, accueil">
          <img
            src={assetUrl('brand/pep-logo-long.svg')}
            alt="PEP Formations et Conseils"
            decoding="async"
          />
        </Link>
        <div className="tafa-nav-links">
          <Link to="/design">Design system initial</Link>
          <button type="button" className="tafa-nav-action" onClick={focusTitleOptions}>
            Comparer les titres
          </button>
        </div>
      </nav>

      <header className="tafa-hero tafa-shell">
        <div className="tafa-hero-title" aria-label="Former des réflexes. Pas des slogans.">
          <div className="tafa-hero-line-mask">
            <h1 className="tafa-hero-line">FORMER DES RÉFLEXES.</h1>
          </div>
          <div className="tafa-hero-line-mask">
            <div className="tafa-hero-line tafa-hero-line--shift">PAS DES SLOGANS.</div>
          </div>
        </div>

        <div className="tafa-hero-support">
          <p>
            Direction <strong>TA-FA</strong> : Montserrat ExtraBold, angles francs et une seule couleur dans les
            phrases. L’impact vient de la composition.
          </p>
          <button
            type="button"
            className="tafa-button tafa-button--primary"
            onClick={focusTitleOptions}
          >
            Voir les quatre traitements
            <span aria-hidden="true">↘</span>
          </button>
        </div>

        <aside className="tafa-signal-rail" aria-label="Principes de direction">
          <span>Sharp editorial</span>
          <span>Paris — France</span>
          <span>TA / FA</span>
        </aside>
      </header>

      <div className="tafa-marquee" aria-label="Thématiques de formation">
        <div className="tafa-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} aria-hidden={index >= marqueeItems.length}>
              {item}
              <i aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      <section
        id="title-options"
        ref={comparisonRef}
        tabIndex={-1}
        className="tafa-comparison tafa-shell"
      >
        <div className="tafa-comparison-layout">
          <div ref={pinRef} className="tafa-pin-copy">
            <h2>QUATRE FAÇONS DE CRÉER L’ACCENT.</h2>
            <p>
              Même phrase, même couleur, même fonte. Seule la mise en scène change. La proposition
              Signal est recommandée : elle reprend la logique de repère du secteur sans tomber dans
              l’esthétique chantier.
            </p>
            <ol className="tafa-rule-list">
              <li>Pas de mot orange dans un titre</li>
              <li>Pas de radius par défaut</li>
              <li>Une coupe oblique comme signature</li>
            </ol>
          </div>

          <div className="tafa-accordion" aria-label="Comparaison des traitements typographiques">
            {treatments.map((treatment) => {
              const isActive = active === treatment.code
              const isSelected = selected === treatment.code
              const panelId = `tafa-treatment-${treatment.code}`
              return (
                <article
                  key={treatment.code}
                  className={`tafa-accordion-item${isActive ? ' is-active' : ''}${
                    isSelected ? ' is-selected' : ''
                  }`}
                  onPointerEnter={() => setActive(treatment.code)}
                >
                  <button
                    type="button"
                    className="tafa-accordion-trigger"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActive(treatment.code)}
                  >
                    <span className="tafa-treatment-code">{treatment.code}</span>
                    <span className="tafa-treatment-name">{treatment.name}</span>
                    {treatment.recommended && (
                      <span className="tafa-treatment-recommendation">Choix conseillé</span>
                    )}
                  </button>

                  <div id={panelId} className="tafa-accordion-content" hidden={!isActive}>
                    <TreatmentSample code={treatment.code} />
                    <div className="tafa-treatment-copy">
                      <strong>{treatment.principle}</strong>
                      <p>{treatment.detail}</p>
                    </div>
                    <button
                      type="button"
                      className="tafa-select-button"
                      onClick={() => chooseTreatment(treatment.code)}
                    >
                      {isSelected ? `Retenu — TA-FA-${treatment.code}` : `Choisir TA-FA-${treatment.code}`}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="tafa-manifesto">
        <div className="tafa-shell">
          <p className="tafa-manifesto-copy">
            {manifesto.split(' ').map((word, index) => (
              <span key={`${word}-${index}`} className="tafa-manifesto-word">
                {word}{' '}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="tafa-shapes tafa-shell">
        <div className="tafa-shapes-heading">
          <h2>LE RADIUS DEVIENT UNE EXCEPTION.</h2>
          <p>
            Les panneaux restent droits. Le biseau porte la signature. Les formes rondes sont
            réservées aux données, à l’état actif ou à un geste réellement interactif.
          </p>
        </div>

        <div className="tafa-shape-grid">
          <article className="tafa-shape-card tafa-shape-card--cut">
            <span>Bloc éditorial</span>
            <strong>Coin coupé, lecture immédiate.</strong>
            <div className="tafa-corner-diagram" aria-hidden="true" />
          </article>
          <article className="tafa-shape-card tafa-shape-card--ink">
            <span>Réassurance</span>
            <strong>Le sombre devient un chapitre, pas une carte.</strong>
            <div className="tafa-stat-line">
              <b>15</b>
              <small>sessions à venir</small>
            </div>
          </article>
          <article className="tafa-shape-card tafa-shape-card--signal">
            <span>Donnée active</span>
            <strong>Le cercle n’apparaît que lorsqu’il informe.</strong>
            <div className="tafa-data-dots" aria-label="Aperçu de densité des sessions">
              <i />
              <i />
              <i className="is-active" />
              <i />
              <i />
            </div>
          </article>
          <article className="tafa-shape-card tafa-shape-card--wave">
            <span>Signature PEP</span>
            <strong>L’impulsion sépare les chapitres.</strong>
            <PulseLine className="tafa-shape-wave" />
          </article>
        </div>
      </section>

      <section className="tafa-action tafa-shell" aria-labelledby="tafa-action-title">
        <div>
          <h2 id="tafa-action-title">LE CODE RETENU DEVIENT LA RÈGLE DU SITE.</h2>
          <p>
            Le choix sera ensuite appliqué au hero, aux titres de section, aux cartes de formation et
            aux panneaux de réassurance.
          </p>
        </div>
        <div className="tafa-action-controls">
          <button
            type="button"
            className="tafa-button tafa-button--primary"
            onClick={() => chooseTreatment(selected)}
          >
            Copier TA-FA-{selected}
            <span aria-hidden="true">↗</span>
          </button>
          <p className="tafa-copy-status" aria-live="polite">
            {copyMessage}
          </p>
        </div>
      </section>

      <footer className="tafa-footer tafa-shell">
        <span>PEP Formations et Conseils</span>
        <a href="mailto:contact@pepformation.com">contact@pepformation.com</a>
        <a href="tel:+33652831877">06 52 83 18 77</a>
      </footer>
    </main>
  )
}
