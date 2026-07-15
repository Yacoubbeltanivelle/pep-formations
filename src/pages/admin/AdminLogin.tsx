import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Bolt } from '@/components/ui'
import { useAdminDemo } from '@/components/admin/AdminDemoProvider'

export default function AdminLogin() {
  const { enterDemo } = useAdminDemo()
  const navigate = useNavigate()
  const location = useLocation()

  const enter = () => {
    const requestedPath = location.state?.from
    const destination =
      typeof requestedPath === 'string' && requestedPath.startsWith('/admin')
        ? requestedPath
        : '/admin'
    enterDemo()
    navigate(destination, { replace: true })
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    enter()
  }

  return (
    <main id="admin-login-main" className="min-h-screen bg-creme text-ink">
      <Seo
        title="Connexion à l’espace admin fictif"
        description="Accès à la démonstration de gestion PEP Formations. Aucune authentification réelle."
        noIndex
      />
      <a href="#admin-login-form" className="skip-link cut-sm">
        Aller au formulaire de connexion
      </a>

      <div className="border-b border-violet-deep bg-violet-deep px-4 py-2.5 text-center text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-creme sm:text-xs">
        ESPACE DÉMO — données fictives, rien n’est enregistré
      </div>

      <div className="grid min-h-[calc(100vh-2.5rem)] lg:grid-cols-[0.9fr_1.1fr]">
        <section className="relative flex flex-col justify-between overflow-hidden bg-ink p-7 text-creme sm:p-10 lg:p-14">
          <div>
            <div className="flex items-center gap-3">
              <Bolt className="h-7 w-auto text-peche" />
              <span className="font-grotesk text-sm font-extrabold uppercase tracking-[0.14em]">
                PEP Admin
              </span>
            </div>
            <p className="mt-16 max-w-xl font-grotesk text-2xl font-extrabold leading-tight sm:text-4xl lg:mt-28">
              Pilotez la maquette comme si elle était déjà en production.
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-creme/70">
              Explorez les formations, sessions et demandes avec des données entièrement fictives. Rien n’est
              transmis ni conservé.
            </p>
          </div>

          <div className="mt-16 border-t border-creme/20 pt-5 text-sm text-creme/60">
            Démonstration locale · aucune authentification réelle
          </div>
        </section>

        <section className="flex items-center px-6 py-14 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-violet">Administration fictive</p>
            <h1 className="display title-signal mt-5 text-[clamp(2rem,5vw,4.2rem)] leading-[0.92]">
              Entrez dans{' '}<br />la démo.
            </h1>
            <p className="mt-6 max-w-lg text-ink/70">
              Utilisez n’importe quels identifiants ou entrez directement. Le mot de passe n’est ni vérifié,
              ni envoyé, ni enregistré.
            </p>

            <form
              id="admin-login-form"
              tabIndex={-1}
              onSubmit={submit}
              className="cut mt-9 border border-ink/20 bg-ivoire p-6 outline-none sm:p-8"
            >
              <div className="space-y-5">
                <label className="block">
                  <span className="font-grotesk text-sm font-extrabold">Identifiant de démonstration</span>
                  <input
                    name="identifiant"
                    type="text"
                    required
                    autoComplete="off"
                    placeholder="demo@pepformation.com"
                    className="mt-2 min-h-11 w-full border border-ink/25 bg-creme px-4 py-3 focus-visible:border-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                  />
                </label>

                <label className="block">
                  <span className="font-grotesk text-sm font-extrabold">Mot de passe fictif</span>
                  <input
                    name="mot-de-passe"
                    type="password"
                    required
                    autoComplete="new-password"
                    placeholder="N’importe quelle valeur"
                    className="mt-2 min-h-11 w-full border border-ink/25 bg-creme px-4 py-3 focus-visible:border-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                  />
                </label>
              </div>

              <button
                type="submit"
                className="cut-sm mt-7 min-h-11 w-full bg-orange px-5 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Se connecter à la démo
              </button>

              <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-[0.12em] text-ink/65">
                <span className="h-px flex-1 bg-ink/15" />
                ou
                <span className="h-px flex-1 bg-ink/15" />
              </div>

              <button
                type="button"
                onClick={enter}
                className="cut-sm min-h-11 w-full border border-ink/25 bg-transparent px-5 py-3.5 font-semibold hover:border-ink/60"
              >
                Entrer en démo sans identifiants
              </button>
            </form>

            <Link to="/" className="mt-7 inline-flex min-h-11 items-center font-semibold text-orange-deep hover:underline">
              ← Retour au site public
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
