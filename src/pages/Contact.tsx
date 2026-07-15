import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button, Kicker } from '@/components/ui'
import { Seo } from '@/components/Seo'
import { formations } from '@/data/formations'

type Cible = 'B2B' | 'B2C'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TEL_RE = /^(?:\+33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/

export default function Contact() {
  const [params] = useSearchParams()
  const prefillSlug = params.get('formation') ?? ''
  const prefillDate = params.get('date') ?? ''

  const [cible, setCible] = useState<Cible>('B2B')
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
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

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.nom.trim()) e.nom = 'Nom requis.'
    if (!EMAIL_RE.test(form.email)) e.email = 'Email invalide.'
    if (!TEL_RE.test(form.tel)) e.tel = 'Téléphone invalide (format FR).'
    if (cible === 'B2B' && !form.entreprise.trim()) e.entreprise = 'Entreprise requise.'
    if (!form.consent) e.consent = 'Consentement requis.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (validate()) setSent(true) // simulation : aucun envoi réseau
  }

  const field = (id: string) => ({
    value: form[id as keyof typeof form] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [id]: e.target.value }),
    'aria-invalid': !!errors[id] || undefined,
    'aria-describedby': errors[id] ? `err-${id}` : undefined,
    className:
      'mt-1 w-full border border-ink/25 bg-ivoire px-3 py-2.5 focus-visible:border-orange focus-visible:outline-none',
  })

  // ── Success screen ─────────────────────────────────────────────────
  if (sent) {
    return (
      <main className="grain min-h-screen bg-creme text-ink">
        <Seo title="Demande enregistrée" />
        <div className="mx-auto w-[min(100%-3rem,1400px)] py-24 text-center">
          <h1 className="display text-section title-signal mx-auto w-fit text-left">
            Demande
            <br />
            enregistrée.
          </h1>
          <p className="mt-6 text-ink/70">
            Votre demande a bien été prise en compte.{' '}
            <strong>(Maquette — aucun envoi réel.)</strong>
          </p>
          <Button href="/formations" variant="ink" className="mt-8">
            Retour au catalogue
          </Button>
        </div>
      </main>
    )
  }

  // ── Main page ──────────────────────────────────────────────────────
  return (
    <main className="grain min-h-screen bg-creme text-ink">
      <Seo
        title="Contact & devis"
        description="Demandez un devis pour vos formations sécurité au travail. Réponse sous 48h ouvrées (indicatif, maquette)."
      />

      {/* Hero */}
      <section className="aurora-solaire relative isolate overflow-hidden border-b border-ink/20">
        <div className="mx-auto w-[min(100%-3rem,1400px)] py-16 lg:py-24">
          <Kicker>Formulaire de contact</Kicker>
          <h1 className="display title-signal mt-4 text-section">
            Contact
            <br />
            &amp;&nbsp;devis.
          </h1>
          <p className="mt-6 max-w-xl font-grotesk text-ink/70">
            Une question, un devis, une demande d'information ? Remplissez ce formulaire — notre
            équipe vous répond sous 48h ouvrées (indicatif).
          </p>
        </div>
      </section>

      {/* Content grid */}
      <section className="mx-auto w-[min(100%-3rem,1400px)] py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:items-start">

          {/* ── Left column : form ── */}
          <div>
            {/* Maquette banner */}
            <div className="cut-sm border border-orange/40 bg-orange/8 px-5 py-3 text-sm font-semibold text-orange mb-8">
              ⚠ Formulaire simulé (maquette) — aucun envoi réel, aucune donnée transmise.
            </div>

            {/* B2B / B2C toggle */}
            <div
              role="group"
              aria-label="Type de demande"
              className="mb-8 flex gap-3"
            >
              <button
                type="button"
                aria-pressed={cible === 'B2B'}
                onClick={() => setCible('B2B')}
                className={[
                  'cut-sm border px-5 py-2.5 text-sm font-semibold transition-colors duration-200',
                  cible === 'B2B'
                    ? 'border-ink bg-ink text-creme'
                    : 'border-ink/25 bg-transparent text-ink hover:border-ink/50',
                ].join(' ')}
              >
                Professionnel (B2B)
              </button>
              <button
                type="button"
                aria-pressed={cible === 'B2C'}
                onClick={() => setCible('B2C')}
                className={[
                  'cut-sm border px-5 py-2.5 text-sm font-semibold transition-colors duration-200',
                  cible === 'B2C'
                    ? 'border-ink bg-ink text-creme'
                    : 'border-ink/25 bg-transparent text-ink hover:border-ink/50',
                ].join(' ')}
              >
                Particulier (B2C)
              </button>
            </div>

            {/* Form */}
            <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">

              {/* Nom complet */}
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">Nom complet *</span>
                <input
                  type="text"
                  autoComplete="name"
                  {...field('nom')}
                />
                {errors.nom && (
                  <span id="err-nom" role="alert" className="mt-1 block text-sm text-orange">
                    {errors.nom}
                  </span>
                )}
              </label>

              {/* Email */}
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">Email *</span>
                <input
                  type="email"
                  autoComplete="email"
                  {...field('email')}
                />
                {errors.email && (
                  <span id="err-email" role="alert" className="mt-1 block text-sm text-orange">
                    {errors.email}
                  </span>
                )}
              </label>

              {/* Téléphone */}
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">Téléphone *</span>
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder="Ex. 06 12 34 56 78"
                  {...field('tel')}
                />
                {errors.tel && (
                  <span id="err-tel" role="alert" className="mt-1 block text-sm text-orange">
                    {errors.tel}
                  </span>
                )}
              </label>

              {/* Entreprise (B2B only) */}
              {cible === 'B2B' && (
                <label className="block">
                  <span className="font-grotesk text-sm font-extrabold">Entreprise *</span>
                  <input
                    type="text"
                    autoComplete="organization"
                    aria-invalid={!!errors.entreprise || undefined}
                    aria-describedby={errors.entreprise ? 'err-entreprise' : undefined}
                    value={form.entreprise}
                    onChange={(e) => setForm({ ...form, entreprise: e.target.value })}
                    className="mt-1 w-full border border-ink/25 bg-ivoire px-3 py-2.5 focus-visible:border-orange focus-visible:outline-none"
                  />
                  {errors.entreprise && (
                    <span id="err-entreprise" role="alert" className="mt-1 block text-sm text-orange">
                      {errors.entreprise}
                    </span>
                  )}
                </label>
              )}

              {/* SIRET (B2B only, optional) */}
              {cible === 'B2B' && (
                <label className="block">
                  <span className="font-grotesk text-sm font-extrabold">
                    N° SIRET{' '}
                    <span className="font-normal text-ink/50">(optionnel)</span>
                  </span>
                  <input
                    type="text"
                    value={form.siret}
                    onChange={(e) => setForm({ ...form, siret: e.target.value })}
                    className="mt-1 w-full border border-ink/25 bg-ivoire px-3 py-2.5 focus-visible:border-orange focus-visible:outline-none"
                    placeholder="Ex. 992 057 174 00011"
                  />
                </label>
              )}

              {/* Formation souhaitée */}
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">
                  Formation souhaitée{' '}
                  <span className="font-normal text-ink/50">(optionnel)</span>
                </span>
                <select
                  value={form.formation}
                  onChange={(e) => setForm({ ...form, formation: e.target.value })}
                  className="mt-1 w-full border border-ink/25 bg-ivoire px-3 py-2.5 focus-visible:border-orange focus-visible:outline-none"
                >
                  <option value="">— Sélectionner une formation —</option>
                  {formations.map((f) => (
                    <option key={f.id} value={f.slug}>
                      {f.titre}
                    </option>
                  ))}
                </select>
              </label>

              {/* Date souhaitée */}
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">
                  Date souhaitée{' '}
                  <span className="font-normal text-ink/50">(optionnel)</span>
                </span>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="mt-1 w-full border border-ink/25 bg-ivoire px-3 py-2.5 focus-visible:border-orange focus-visible:outline-none"
                />
              </label>

              {/* Message */}
              <label className="block">
                <span className="font-grotesk text-sm font-extrabold">
                  Message / précisions{' '}
                  <span className="font-normal text-ink/50">(optionnel)</span>
                </span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1 w-full border border-ink/25 bg-ivoire px-3 py-2.5 focus-visible:border-orange focus-visible:outline-none resize-y"
                />
              </label>

              {/* Consentement */}
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    aria-invalid={!!errors.consent || undefined}
                    aria-describedby={errors.consent ? 'err-consent' : undefined}
                    className="mt-1 h-4 w-4 shrink-0 accent-orange"
                  />
                  <span className="text-sm text-ink/70">
                    J'accepte que mes données soient utilisées pour traiter ma demande.{' '}
                    <span className="text-ink/50">(Maquette — aucun stockage réel.)</span>
                  </span>
                </label>
                {errors.consent && (
                  <span id="err-consent" role="alert" className="mt-1 block text-sm text-orange">
                    {errors.consent}
                  </span>
                )}
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 font-sans font-semibold text-[0.95rem] leading-none cursor-pointer transition-transform duration-300 hover:-translate-y-0.5 bg-orange text-white cut-sm"
                >
                  Envoyer la demande
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-white transition-[width] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:w-6"
                  />
                </button>
              </div>
            </form>
          </div>

          {/* ── Right column : coordonnées ── */}
          <div className="flex flex-col gap-6">
            <div className="cut border border-ink/25 p-6">
              <p className="font-grotesk text-sm font-extrabold uppercase tracking-wider text-ink/50 mb-4">
                Nos coordonnées
              </p>
              <address className="not-italic flex flex-col gap-2 text-sm text-ink/80">
                <span>61 Rue de Lyon, 75012 Paris</span>
                <a
                  href="tel:+33652831877"
                  className="text-orange hover:underline"
                >
                  06 52 83 18 77
                </a>
                <a
                  href="mailto:contact@pepformation.com"
                  className="text-orange hover:underline"
                >
                  contact@pepformation.com
                </a>
                <span className="text-ink/50 text-xs mt-2">SIRET 992 057 174 00011</span>
              </address>

              <div className="mt-6 border-t border-ink/10 pt-4">
                <p className="text-sm text-ink/70">
                  <strong>Délai de réponse :</strong> Réponse sous 48h ouvrées{' '}
                  <span className="text-ink/50">(indicatif, maquette)</span>
                </p>
              </div>
            </div>

            <div className="cut overflow-hidden border border-ink/25">
              <img
                src="/images/contact-adresse.webp"
                alt="Façade du centre de formation PEP"
                loading="lazy"
                className="w-full object-cover max-h-56"
              />
            </div>
          </div>

        </div>
      </section>
    </main>
  )
}
