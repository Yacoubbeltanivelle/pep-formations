import { useMemo, useState, type FormEvent } from 'react'
import { Seo } from '@/components/Seo'
import {
  useAdminDemo,
  type AdminSettings,
} from '@/components/admin/AdminDemoProvider'

type SettingsErrors = Partial<Record<keyof AdminSettings, string>>

interface FieldProps {
  id: keyof AdminSettings
  label: string
  value: string
  error?: string
  hint?: string
  type?: 'text' | 'email' | 'tel' | 'url'
  inputMode?: 'email' | 'numeric' | 'tel' | 'url'
  autoComplete?: string
  required?: boolean
  onChange: (field: keyof AdminSettings, value: string) => void
}

interface TextAreaFieldProps extends Omit<FieldProps, 'type' | 'autoComplete'> {
  maxLength: number
  rows?: number
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const REQUIRED_FIELDS: Array<keyof AdminSettings> = [
  'nomOrganisation',
  'adresse',
  'telephone',
  'email',
  'siret',
  'accrocheAccueil',
  'texteDevis',
  'texteFooter',
]
const SOCIAL_FIELDS: Array<keyof AdminSettings> = ['linkedin', 'instagram', 'facebook']

function isValidFrenchPhone(value: string): boolean {
  const compact = value.replace(/[\s.-]/g, '')
  return /^(?:\+33[1-9]\d{8}|0[1-9]\d{8})$/.test(compact)
}

function isValidHttpsUrl(value: string): boolean {
  if (value !== value.trim() || /\s/.test(value)) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && Boolean(url.hostname)
  } catch {
    return false
  }
}

function getFieldError(field: keyof AdminSettings, value: string): string | undefined {
  if (REQUIRED_FIELDS.includes(field) && !value.trim()) return 'Ce champ est requis.'
  if (field === 'email' && value && !EMAIL_RE.test(value)) return 'Saisissez une adresse email valide.'
  if (field === 'telephone' && value && !isValidFrenchPhone(value)) return 'Saisissez un numéro français valide.'
  if (field === 'siret' && value && !/^\d{14}$/.test(value.replace(/\s/g, ''))) return 'Le SIRET doit contenir 14 chiffres.'
  if (SOCIAL_FIELDS.includes(field) && value && !isValidHttpsUrl(value)) {
    return 'Ajoutez une adresse complète et valide commençant par https://.'
  }
  return undefined
}

const fieldBaseClassName =
  'mt-2 min-h-11 w-full border bg-creme px-4 py-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange'

function describedBy(id: keyof AdminSettings, error?: string, hint?: string): string | undefined {
  const ids = [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean)
  return ids.length ? ids.join(' ') : undefined
}

function TextField({
  id,
  label,
  value,
  error,
  hint,
  type = 'text',
  inputMode,
  autoComplete,
  required = false,
  onChange,
}: FieldProps) {
  return (
    <div className="block">
      <label htmlFor={id} className="font-grotesk text-sm font-extrabold">
        {label}{required ? ' *' : ''}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        onChange={(event) => onChange(id, event.target.value)}
        className={`${fieldBaseClassName} ${error ? 'border-[#A1281D]' : 'border-ink/25 focus-visible:border-orange'}`}
      />
      {hint ? <span id={`${id}-hint`} className="mt-1.5 block text-xs text-ink/65">{hint}</span> : null}
      {error ? <span id={`${id}-error`} className="mt-1.5 block text-sm font-semibold text-[#A1281D]">{error}</span> : null}
    </div>
  )
}

function TextAreaField({
  id,
  label,
  value,
  error,
  hint,
  required = false,
  maxLength,
  rows = 4,
  onChange,
}: TextAreaFieldProps) {
  return (
    <div className="block">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={id} className="font-grotesk text-sm font-extrabold">
          {label}{required ? ' *' : ''}
        </label>
        <span aria-hidden="true" className="text-xs font-semibold text-[#177E74]">{value.length}/{maxLength}</span>
      </div>
      <textarea
        id={id}
        value={value}
        rows={rows}
        maxLength={maxLength}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(id, error, hint)}
        onChange={(event) => onChange(id, event.target.value)}
        className={`${fieldBaseClassName} resize-y ${error ? 'border-[#A1281D]' : 'border-ink/25 focus-visible:border-orange'}`}
      />
      {hint ? <span id={`${id}-hint`} className="mt-1.5 block text-xs text-ink/65">{hint}</span> : null}
      {error ? <span id={`${id}-error`} className="mt-1.5 block text-sm font-semibold text-[#A1281D]">{error}</span> : null}
    </div>
  )
}

export default function AdminParametres() {
  const { settings, setSettings, notify } = useAdminDemo()
  const [draft, setDraft] = useState<AdminSettings>(() => ({ ...settings }))
  const [errors, setErrors] = useState<SettingsErrors>({})

  const dirty = useMemo(
    () => (Object.keys(settings) as Array<keyof AdminSettings>).some((key) => settings[key] !== draft[key]),
    [draft, settings],
  )

  const updateField = (field: keyof AdminSettings, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const error = getFieldError(field, value)
      const next = { ...current }
      if (error) next[field] = error
      else delete next[field]
      return next
    })
  }

  const validate = (): boolean => {
    const next: SettingsErrors = {}
    ;(Object.keys(draft) as Array<keyof AdminSettings>).forEach((field) => {
      const error = getFieldError(field, draft[field])
      if (error) next[field] = error
    })

    setErrors(next)
    const firstInvalid = Object.keys(next)[0] as keyof AdminSettings | undefined
    if (firstInvalid) requestAnimationFrame(() => document.getElementById(firstInvalid)?.focus())
    return !firstInvalid
  }

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return
    setSettings({ ...draft })
    notify('Paramètres enregistrés — modification simulée (maquette)')
  }

  const cancelChanges = () => {
    setDraft({ ...settings })
    setErrors({})
    requestAnimationFrame(() => document.getElementById('nomOrganisation')?.focus())
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
      <Seo title="Paramètres — admin démo" noIndex />

      <header className="flex flex-col gap-4 border-b border-ink/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet">Réglages locaux fictifs</p>
          <h1 tabIndex={-1} className="display title-signal mt-3 text-section outline-none">Paramètres.</h1>
          <p className="mt-3 max-w-2xl text-sm text-ink/65">
            Modifiez les coordonnées, réseaux et textes de démonstration. Aucun contenu public réel n’est changé.
          </p>
        </div>
        <div
          role="status"
          aria-live="polite"
          className={`cut-sm w-fit border px-5 py-3 text-sm font-extrabold ${dirty ? 'border-violet/45 bg-violet/[0.045] text-violet-deep' : 'border-turquoise/60 bg-ivoire text-[#177E74]'}`}
        >
          {dirty ? 'Brouillon modifié' : 'Réglages à jour'}
        </div>
      </header>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)] xl:items-start">
        <form noValidate onSubmit={save} className="space-y-6">
          {Object.keys(errors).length > 0 ? (
            <div role="alert" className="cut-sm border border-[#A1281D]/50 bg-ivoire p-4 text-sm text-ink">
              <p className="font-grotesk font-extrabold">Le formulaire contient des informations à corriger.</p>
              <p className="mt-1 text-ink/65">Le focus a été placé sur le premier champ concerné.</p>
            </div>
          ) : null}

          <fieldset className="cut-sm border border-ink/20 bg-ivoire p-5 sm:p-7">
            <legend className="px-2 font-grotesk text-xl font-extrabold">Coordonnées</legend>
            <p className="mb-6 mt-1 text-sm text-ink/65">Informations affichées dans cette simulation d’administration.</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <TextField id="nomOrganisation" label="Nom de l’organisme" value={draft.nomOrganisation} error={errors.nomOrganisation} required autoComplete="organization" onChange={updateField} />
              </div>
              <TextField id="email" label="Email" value={draft.email} error={errors.email} type="email" required autoComplete="email" onChange={updateField} />
              <TextField id="telephone" label="Téléphone" value={draft.telephone} error={errors.telephone} type="tel" required autoComplete="tel" onChange={updateField} />
              <div className="sm:col-span-2">
                <TextField id="adresse" label="Adresse" value={draft.adresse} error={errors.adresse} required autoComplete="street-address" onChange={updateField} />
              </div>
              <TextField id="siret" label="SIRET" value={draft.siret} error={errors.siret} hint="14 chiffres — donnée affichée à titre de maquette." inputMode="numeric" required onChange={updateField} />
            </div>
          </fieldset>

          <fieldset className="cut-sm border border-ink/20 bg-ivoire p-5 sm:p-7">
            <legend className="px-2 font-grotesk text-xl font-extrabold">Réseaux</legend>
            <p className="mb-6 mt-1 text-sm text-ink/65">Liens fictifs uniquement. Aucun profil externe n’est créé ni vérifié.</p>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField id="linkedin" label="LinkedIn" value={draft.linkedin} error={errors.linkedin} type="url" hint="Adresse complète en https://" onChange={updateField} />
              <TextField id="instagram" label="Instagram" value={draft.instagram} error={errors.instagram} type="url" hint="Adresse complète en https://" onChange={updateField} />
              <div className="sm:col-span-2">
                <TextField id="facebook" label="Facebook" value={draft.facebook} error={errors.facebook} type="url" hint="Optionnel — laissez vide si le réseau n’est pas utilisé." onChange={updateField} />
              </div>
            </div>
          </fieldset>

          <fieldset className="cut-sm border border-ink/20 bg-ivoire p-5 sm:p-7">
            <legend className="px-2 font-grotesk text-xl font-extrabold">Textes</legend>
            <p className="mb-6 mt-1 text-sm text-ink/65">Extraits éditoriaux fictifs pour simuler la gestion du site.</p>
            <div className="space-y-5">
              <TextAreaField id="accrocheAccueil" label="Accroche d’accueil" value={draft.accrocheAccueil} error={errors.accrocheAccueil} maxLength={120} rows={3} required onChange={updateField} />
              <TextAreaField id="texteDevis" label="Texte du bloc devis" value={draft.texteDevis} error={errors.texteDevis} maxLength={240} required onChange={updateField} />
              <TextAreaField id="texteFooter" label="Texte du pied de page" value={draft.texteFooter} error={errors.texteFooter} maxLength={240} required onChange={updateField} />
            </div>
          </fieldset>

          <div className="cut-sm flex flex-col gap-3 border border-ink/20 bg-ivoire p-5 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={!dirty}
              aria-describedby="settings-save-help"
              className="cut-sm min-h-11 bg-orange px-5 py-3 font-semibold text-ink disabled:cursor-not-allowed disabled:bg-ink/10 disabled:text-ink/50"
            >
              Enregistrer les réglages
            </button>
            <button
              type="button"
              disabled={!dirty}
              onClick={cancelChanges}
              className="min-h-11 px-4 py-3 font-semibold text-orange-deep hover:underline disabled:cursor-not-allowed disabled:text-ink/45 disabled:no-underline"
            >
              Annuler les changements
            </button>
            <p id="settings-save-help" className="text-xs text-ink/65 sm:ml-auto">
              {dirty ? 'Enregistrez ou annulez le brouillon.' : 'Modifiez au moins une valeur pour enregistrer.'} Les valeurs initiales reviennent au rechargement.
            </p>
          </div>
        </form>

        <aside aria-labelledby="settings-preview-title" className="cut border border-ink/20 bg-ivoire p-5 sm:p-7 xl:sticky xl:top-6">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet">Lecture locale</p>
          <h2 id="settings-preview-title" className="mt-2 font-grotesk text-2xl font-extrabold">Aperçu enregistré</h2>
          <p className="mt-2 text-sm text-ink/65">Cet aperçu change uniquement après l’enregistrement simulé.</p>

          <section className="mt-6 border-t border-ink/15 pt-5" aria-labelledby="preview-contact-title">
            <h3 id="preview-contact-title" className="font-grotesk text-lg font-extrabold">Coordonnées</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="font-bold uppercase tracking-[0.08em] text-ink/65">Organisme</dt><dd className="mt-1">{settings.nomOrganisation}</dd></div>
              <div><dt className="font-bold uppercase tracking-[0.08em] text-ink/65">Adresse</dt><dd className="mt-1">{settings.adresse}</dd></div>
              <div>
                <dt className="font-bold uppercase tracking-[0.08em] text-ink/65">Contact</dt>
                <dd className="mt-1 break-words"><span className="block">{settings.telephone}</span><span className="block">{settings.email}</span></dd>
              </div>
              <div><dt className="font-bold uppercase tracking-[0.08em] text-ink/65">SIRET</dt><dd className="mt-1">{settings.siret}</dd></div>
            </dl>
          </section>

          <section className="mt-6 border-t border-ink/15 pt-5" aria-labelledby="preview-social-title">
            <h3 id="preview-social-title" className="font-grotesk text-lg font-extrabold">Réseaux fictifs</h3>
            <ul className="mt-4 space-y-2 text-sm text-ink/75">
              <li className="break-all"><strong>LinkedIn :</strong> {settings.linkedin || 'Non renseigné'}</li>
              <li className="break-all"><strong>Instagram :</strong> {settings.instagram || 'Non renseigné'}</li>
              <li className="break-all"><strong>Facebook :</strong> {settings.facebook || 'Non renseigné'}</li>
            </ul>
          </section>

          <section className="mt-6 border-t border-ink/15 pt-5" aria-labelledby="preview-copy-title">
            <h3 id="preview-copy-title" className="font-grotesk text-lg font-extrabold">Textes enregistrés</h3>
            <blockquote className="mt-4 border-l-4 border-violet bg-violet/[0.045] p-4 font-grotesk font-extrabold">
              {settings.accrocheAccueil}
            </blockquote>
            <p className="mt-4 text-sm leading-relaxed text-ink/75">{settings.texteDevis}</p>
            <p className="mt-3 border-t border-ink/10 pt-3 text-xs leading-relaxed text-ink/65">{settings.texteFooter}</p>
          </section>

          <div className="mt-6 border border-turquoise/50 bg-turquoise/[0.06] p-4 text-sm text-ink/75">
            <strong className="text-[#177E74]">Maquette locale :</strong> ces réglages ne modifient ni le site public, ni un serveur distant.
          </div>
        </aside>
      </div>
    </div>
  )
}
