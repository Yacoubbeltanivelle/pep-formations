import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import { useSearchParams } from 'react-router-dom'
import { Badge, Button, Kicker } from '@/components/ui'
import { Seo } from '@/components/Seo'
import { formations } from '@/data/formations'
import { assetUrl } from '@/utils/assetUrl'

type Cible = 'B2B' | 'B2C'

interface FormState {
  nom: string
  email: string
  tel: string
  entreprise: string
  siret: string
  formation: string
  date: string
  message: string
  consent: boolean
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TEL_RE = /^(?:\+33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day))

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  )
}

const errorLabels: Record<string, string> = {
  nom: 'Nom complet',
  email: 'Email',
  tel: 'Téléphone',
  entreprise: 'Entreprise',
  consent: 'Consentement RGPD',
}

const inputClassName =
  'mt-2 min-h-11 w-full border border-ink/25 bg-ivoire px-3 py-2.5 text-base text-ink transition-colors duration-200 focus-visible:border-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange'

export default function Contact() {
  const [params] = useSearchParams()
  const requestedSlug = params.get('formation') ?? ''
  const requestedDate = params.get('date') ?? ''
  const prefilledFormation = formations.find((formation) => formation.slug === requestedSlug)
  const prefillSlug = prefilledFormation?.slug ?? ''
  const prefillDate = isValidIsoDate(requestedDate) ? requestedDate : ''

  const [cible, setCible] = useState<Cible>('B2B')
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState<FormState>({
    nom: '',
    email: '',
    tel: '',
    entreprise: '',
    siret: '',
    formation: prefillSlug,
    date: prefillDate,
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const errorSummaryRef = useRef<HTMLDivElement>(null)
  const successTitleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    setForm((current) => {
      if (current.formation === prefillSlug && current.date === prefillDate) return current

      return {
        ...current,
        formation: prefillSlug,
        date: prefillDate,
      }
    })
  }, [prefillDate, prefillSlug])

  useEffect(() => {
    if (!sent) return

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const frame = requestAnimationFrame(() => {
      successTitleRef.current?.focus({ preventScroll: true })
    })

    return () => cancelAnimationFrame(frame)
  }, [sent])

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const selectCible = (nextCible: Cible) => {
    setCible(nextCible)
    if (nextCible === 'B2C') {
      setErrors((current) => {
        if (!current.entreprise) return current
        const next = { ...current }
        delete next.entreprise
        return next
      })
    }
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {}
    if (!form.nom.trim()) nextErrors.nom = 'Saisissez votre nom complet.'
    if (!EMAIL_RE.test(form.email.trim())) nextErrors.email = 'Saisissez une adresse email valide.'
    if (!TEL_RE.test(form.tel.trim())) {
      nextErrors.tel = 'Saisissez un numéro français valide, par exemple 06 12 34 56 78.'
    }
    if (cible === 'B2B' && !form.entreprise.trim()) {
      nextErrors.entreprise = 'Saisissez le nom de votre entreprise.'
    }
    if (!form.consent) nextErrors.consent = 'Le consentement est requis pour continuer.'

    setErrors(nextErrors)
    return nextErrors
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()

    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus())
      return
    }

    // Maquette uniquement : aucune requête réseau et aucune persistance.
    setSent(true)
  }

  const textFieldProps = (id: keyof FormState) => ({
    name: id,
    value: String(form[id]),
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      updateField(id, event.target.value),
    'aria-invalid': errors[id] ? true : undefined,
    'aria-describedby': errors[id] ? `err-${id}` : undefined,
    className: inputClassName,
  })

  const formattedPrefillDate = prefillDate
    ? new Date(`${prefillDate}T12:00:00`).toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  if (sent) {
    return (
      <main className="grain min-h-[70vh] bg-creme text-ink">
        <Seo title="Demande enregistrée" />
        <div className="mx-auto w-[min(100%-3rem,1400px)] py-20 text-center sm:py-24">
          <p className="font-grotesk text-sm font-extrabold uppercase tracking-[0.18em] text-violet">
            Simulation terminée
          </p>
          <h1
            ref={successTitleRef}
            tabIndex={-1}
            aria-label="Demande enregistrée."
            className="display text-section title-signal mx-auto mt-5 w-fit text-left focus:outline-2 focus:outline-offset-4 focus:outline-violet"
          >
            Demande
            <br />
            enregistrée.
          </h1>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-ink/75">
            Le parcours de démonstration est terminé.{' '}
            <strong>Maquette : aucune donnée n’a été envoyée ni enregistrée.</strong>
          </p>
          <Button href="/formations" variant="ink" className="mt-8 min-h-11">
            Retour au catalogue
          </Button>
        </div>
      </main>
    )
  }

  const errorEntries = Object.entries(errors)

  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title="Contact & devis"
        description="Formulaire de demande de devis pour les formations sécurité au travail PEP (maquette de démonstration, aucun envoi réel)."
      />

      <section className="aurora-solaire relative isolate overflow-hidden border-b border-ink/20">
        <div className="mx-auto w-[min(100%-3rem,1400px)] py-14 sm:py-16 lg:py-20">
          <Kicker>Contact & devis</Kicker>
          <h1
            aria-label="Parlons de votre besoin."
            className="display title-signal mt-5 text-section"
          >
            Parlons de
            <br />
            votre besoin.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            Entreprise ou particulier, précisez votre contexte et la formation recherchée. Ce
            formulaire simule le parcours de demande de devis.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="contact-form-title"
        className="mx-auto w-[min(100%-3rem,1400px)] py-14 sm:py-16 lg:py-20"
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] lg:items-start lg:gap-14">
          <div>
            <div className="cut-sm mb-8 border border-violet/40 bg-violet/5 px-5 py-4 text-sm text-violet-deep">
              <p className="font-grotesk font-extrabold">Formulaire simulé — maquette</p>
              <p className="mt-1 leading-relaxed">
                Aucune donnée n’est transmise, stockée ou envoyée à l’issue de cette démonstration.
              </p>
            </div>

            {(prefilledFormation || prefillDate) && (
              <div
                aria-label="Contexte de pré-réservation"
                className="cut-sm mb-8 border border-ink/25 bg-ivoire px-5 py-4"
              >
                <p className="font-grotesk text-sm font-extrabold uppercase tracking-[0.1em] text-ink/60">
                  Demande préremplie
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {prefilledFormation && <span className="font-semibold">{prefilledFormation.titre}</span>}
                  {prefillDate && <Badge tone="turquoise">{formattedPrefillDate}</Badge>}
                </div>
              </div>
            )}

            <h2 id="contact-form-title" className="font-grotesk text-xl font-extrabold sm:text-2xl">
              Votre demande
            </h2>
            <p className="mt-2 text-sm text-ink/65">Les champs marqués d’un astérisque sont requis.</p>

            <div className="mt-7">
              <p id="cible-label" className="font-grotesk text-sm font-extrabold">
                Vous êtes *
              </p>
              <div
                role="group"
                aria-labelledby="cible-label"
                className="mt-2 flex flex-wrap gap-3"
              >
                {(['B2B', 'B2C'] as const).map((option) => {
                  const active = cible === option
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectCible(option)}
                      className={[
                        'cut-sm min-h-11 cursor-pointer border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange',
                        active
                          ? 'border-ink bg-ink text-creme'
                          : 'border-ink/25 bg-ivoire text-ink hover:border-ink/60',
                      ].join(' ')}
                    >
                      {option === 'B2B' ? 'Professionnel (B2B)' : 'Particulier (B2C)'}
                    </button>
                  )
                })}
              </div>
            </div>

            <form onSubmit={onSubmit} noValidate className="mt-8 flex flex-col gap-6">
              {errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  aria-live="assertive"
                  className="cut-sm border-l-4 border-violet bg-violet/5 px-5 py-4 text-violet-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet"
                >
                  <p className="font-grotesk font-extrabold">
                    Vérifiez {errorEntries.length} champ{errorEntries.length > 1 ? 's' : ''} avant de continuer.
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                    {errorEntries.map(([key, message]) => (
                      <li key={key}>
                        <button
                          type="button"
                          onClick={() => document.getElementById(key)?.focus()}
                          className="font-semibold text-orange-deep underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-deep"
                        >
                          {errorLabels[key] ?? key}
                        </button>{' '}
                        — {message}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <label htmlFor="nom" className="font-grotesk text-sm font-extrabold">
                  Nom complet *
                </label>
                <input id="nom" type="text" autoComplete="name" required {...textFieldProps('nom')} />
                {errors.nom && <p id="err-nom" className="mt-2 text-sm font-semibold text-violet-deep">{errors.nom}</p>}
              </div>

              <div>
                <label htmlFor="email" className="font-grotesk text-sm font-extrabold">
                  Email *
                </label>
                <input id="email" type="email" autoComplete="email" required {...textFieldProps('email')} />
                {errors.email && <p id="err-email" className="mt-2 text-sm font-semibold text-violet-deep">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="tel" className="font-grotesk text-sm font-extrabold">
                  Téléphone *
                </label>
                <input
                  id="tel"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Ex. 06 12 34 56 78"
                  required
                  {...textFieldProps('tel')}
                />
                {errors.tel && <p id="err-tel" className="mt-2 text-sm font-semibold text-violet-deep">{errors.tel}</p>}
              </div>

              {cible === 'B2B' && (
                <div>
                  <label htmlFor="entreprise" className="font-grotesk text-sm font-extrabold">
                    Entreprise *
                  </label>
                  <input
                    id="entreprise"
                    type="text"
                    autoComplete="organization"
                    required
                    {...textFieldProps('entreprise')}
                  />
                  {errors.entreprise && (
                    <p id="err-entreprise" className="mt-2 text-sm font-semibold text-violet-deep">
                      {errors.entreprise}
                    </p>
                  )}
                </div>
              )}

              {cible === 'B2B' && (
                <div>
                  <label htmlFor="siret" className="font-grotesk text-sm font-extrabold">
                    N° SIRET <span className="font-sans font-normal text-ink/60">(optionnel)</span>
                  </label>
                  <input
                    id="siret"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="Ex. 992 057 174 00011"
                    {...textFieldProps('siret')}
                  />
                </div>
              )}

              <div>
                <label htmlFor="formation" className="font-grotesk text-sm font-extrabold">
                  Formation souhaitée{' '}
                  <span className="font-sans font-normal text-ink/60">(optionnel)</span>
                </label>
                <select id="formation" {...textFieldProps('formation')}>
                  <option value="">Sélectionner une formation</option>
                  {formations.map((formation) => (
                    <option key={formation.id} value={formation.slug}>
                      {formation.titre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="date" className="font-grotesk text-sm font-extrabold">
                  Date souhaitée <span className="font-sans font-normal text-ink/60">(optionnel)</span>
                </label>
                <input id="date" type="date" {...textFieldProps('date')} />
              </div>

              <div>
                <label htmlFor="message" className="font-grotesk text-sm font-extrabold">
                  Message / précisions{' '}
                  <span className="font-sans font-normal text-ink/60">(optionnel)</span>
                </label>
                <textarea id="message" rows={5} {...textFieldProps('message')} className={`${inputClassName} resize-y`} />
              </div>

              <div>
                <label htmlFor="consent" className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
                  <input
                    id="consent"
                    type="checkbox"
                    checked={form.consent}
                    name="consent"
                    onChange={(event) => updateField('consent', event.target.checked)}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={errors.consent ? 'err-consent consent-help' : 'consent-help'}
                    required
                    className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                  />
                  <span className="text-sm leading-relaxed text-ink/75">
                    J’accepte l’utilisation de mes données pour traiter cette demande.{' '}
                    <span id="consent-help" className="text-ink/60">
                      Maquette : aucun stockage réel.
                    </span>
                  </span>
                </label>
                {errors.consent && (
                  <p id="err-consent" className="mt-2 text-sm font-semibold text-violet-deep">
                    {errors.consent}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="submit"
                  className="group inline-flex min-h-11 cursor-pointer items-center gap-2.5 bg-orange px-6 py-3.5 font-sans text-[0.95rem] font-semibold leading-none text-ink transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange cut-sm"
                >
                  Enregistrer la demande
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-ink transition-[width] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:w-6"
                  />
                </button>
                <p className="mt-3 text-xs leading-relaxed text-ink/60">
                  Action simulée : ce bouton n’effectue aucun envoi réseau.
                </p>
              </div>
            </form>
          </div>

          <aside aria-labelledby="coordonnees-title" className="flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="cut border border-ink/25 bg-ivoire p-6 sm:p-7">
              <h2 id="coordonnees-title" className="font-grotesk text-lg font-extrabold">
                Nos coordonnées
              </h2>
              <address className="mt-5 flex flex-col gap-3 not-italic text-sm leading-relaxed text-ink/80">
                <span>61 Rue de Lyon, 75012 Paris</span>
                <a
                  href="tel:+33652831877"
                  className="inline-flex min-h-11 w-fit items-center font-semibold text-orange-deep underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-deep"
                >
                  06 52 83 18 77
                </a>
                <a
                  href="mailto:contact@pepformation.com"
                  className="inline-flex min-h-11 w-fit items-center break-all font-semibold text-orange-deep underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-deep"
                >
                  contact@pepformation.com
                </a>
                <span className="mt-2 border-t border-ink/15 pt-4 text-xs text-ink/60">
                  SIRET 992 057 174 00011
                </span>
              </address>
            </div>

            <figure className="cut overflow-hidden border border-ink/25 bg-ivoire">
              <img
                src={assetUrl('images/contact-adresse.webp')}
                alt="Immeuble parisien illustrant l’adresse de contact"
                loading="lazy"
                decoding="async"
                className="h-64 w-full object-cover sm:h-72 lg:h-80"
              />
              <figcaption className="border-t border-ink/15 px-4 py-3 text-xs text-ink/60">
                Visuel d’ambiance illustratif — maquette.
              </figcaption>
            </figure>
          </aside>
        </div>
      </section>
    </main>
  )
}
