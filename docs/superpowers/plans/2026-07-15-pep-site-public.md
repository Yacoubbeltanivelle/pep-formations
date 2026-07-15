# Site public PEP Formations — Plan d'implémentation (cycle 1/2)

> **Statut au 15 juillet 2026 :** tâches 1 à 18 implémentées. Passe d'audit accessibilité,
> performance et cohérence en cours de validation visuelle ; aucun nouveau commit/push avant accord utilisateur.
> Les cases ci-dessous sont conservées comme trace du plan d'exécution d'origine.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Compléter la maquette PEP Formations avec toutes les pages publiques (catalogue filtré, fiche formation dynamique, calendrier multi-mois, formulaire devis B2B/B2C simulé, pages secondaires, 404), un chrome partagé, des images réelles, en préparant le routing GitHub Pages — sans casser l'existant.

**Architecture:** Layout route React Router 7 (`PublicLayout` + `<Outlet/>`) portant Nav/Footer/ScrollToTop/transition une seule fois. Pages allégées consommant des données statiques enrichies (`src/data/`) et les primitives `@/components/ui`. Filtres/calendrier en état React local ; préremplissage inter-pages via query params.

**Tech Stack:** Vite 6 · React 18 · TypeScript strict · Tailwind CSS v4 (`@theme`) · GSAP/ScrollTrigger · Lenis · React Router 7 · sharp (images).

**Spec de référence :** [`docs/superpowers/specs/2026-07-15-pep-site-public-design.md`](../specs/2026-07-15-pep-site-public-design.md)

## Modèle de vérification (adapté au projet)

Ce projet est une **maquette visuelle sans framework de test**. Chaque tâche se vérifie ainsi (remplace le cycle TDD/commit du gabarit générique) :

1. **`npm run build`** passe sans erreur (TypeScript strict = filet de sécurité principal).
2. **`npm run dev`** + contrôle **visuel et d'interaction** contre la checklist d'acceptation de la tâche.
3. Pour les tâches « page » : **screenshot + validation utilisateur** avant de passer à la suivante.

**Aucun `git commit` durant ce cycle** : le dépôt n'est pas initialisé (`git init` différé au cycle 2). Chaque tâche se clôt par un **point de validation**, pas un commit. *(Option : un `git init` purement local pour rollback est possible si l'utilisateur le souhaite — à décider hors plan.)*

## Global Constraints

Ces règles s'appliquent à **toutes** les tâches (copiées du spec / `CLAUDE.md` / `DESIGN-SYSTEM.md`) :

- **Maquette** : données factices en dur, **aucun backend/CMS/analytics**, formulaires **simulés** (jamais d'envoi réel), mentions « démo / illustratif / maquette » là où un visiteur pourrait croire à une vraie donnée.
- **Direction TA-FA-M2** : titres `.display` (Montserrat ExtraBold, proche du logo, uppercase, **monochromes** — jamais deux couleurs dans une phrase) + `.title-signal` pour l'accent. Titraille = `font-grotesk`. Corps = défaut (`font-sans`).
- **Formes FA** : angles francs, **`.cut`/`.cut-sm` + `border border-ink/25`** sur cartes/boutons/images. **Pas de `rounded-*`** (sauf points ronds calendrier/boutons). Relief par bordures 1px, pas d'ombres.
- **Couleurs sémantiques** : **orange = ACTION uniquement** (`bg-orange text-ink` pour les CTA, `text-orange-deep` pour les petits liens sur fond clair). **turquoise = données** (calendrier, places). violet = identité/B2B. creme = fond, ivoire = surfaces, ink = sombre/texte.
- **Réutiliser** les primitives `@/components/ui` et les tokens — ne pas réinventer le design system.
- **Motion** : `useReveal` pour les apparitions ; **toujours** fallback `prefers-reduced-motion` via `prefersReducedMotion()` (`@/motion/LenisProvider`).
- **A11y AA** : landmarks, `aria-label`, focus visible, navigation clavier (calendrier/filtres/accordéon/burger/onglets), contrastes, `alt` partout, `aria-live` sur zones dynamiques.
- **Responsive mobile-first** partout. Largeur de contenu standard : `w-[min(100%-3rem,1400px)] mx-auto`.
- **Garde-fous éditoriaux** : durées « (indicatif) », données chiffrées « illustratif / maquette », aucune promesse absolue.
- **Images** : chaque `<img>` a un `alt` descriptif + `loading="lazy"` (sauf hero). WebP < 200 Ko, vérifiée visuellement avant intégration.
- **Coordonnées officielles** : 61 Rue de Lyon, 75012 Paris · 06 52 83 18 77 · contact@pepformation.com · SIRET 992 057 174 00011.
- `npm run build` doit **toujours** passer (TS strict) après chaque tâche.

## File Structure

**Créés :**
```
src/components/
  Seo.tsx                       # set document.title + meta description
  layout/
    PublicLayout.tsx            # Nav + ScrollToTop + PageTransition + Outlet + Footer
    ScrollToTop.tsx             # scroll top au changement de pathname
    PageTransition.tsx          # fade léger (fallback reduced-motion)
  ui/
    FormationCard.tsx           # carte formation factorisée (+ export dans index.ts)
    Accordion.tsx               # accordéon a11y (programme des fiches)
src/pages/
  Catalogue.tsx                 # /formations
  FicheFormation.tsx            # /formations/:slug
  Sessions.tsx                  # /sessions
  Contact.tsx                   # /contact
  Entreprises.tsx               # /entreprises
  APropos.tsx                   # /a-propos
  MentionsLegales.tsx           # /mentions-legales
  Confidentialite.tsx           # /confidentialite
  NotFound.tsx                  # 404 (remplace EnConstruction)
src/data/
  temoignages.ts                # 6-8 témoignages
  formateurs.ts                 # 3-4 formateurs
tools/
  optimize-pexels.mjs           # sharp → WebP des images Pexels
```

**Modifiés :**
```
src/data/types.ts               # Theme (6 catégories) + Formation (champs enrichis) + ProgrammeModule
src/data/formations.ts          # 6 → 12 formations, toutes enrichies
src/data/sessions.ts            # 15 → ~40 sessions sur 3 mois
src/components/ui/index.ts      # exporter FormationCard, Accordion
src/components/home/FormationsPhares.tsx  # consommer FormationCard factorisée
src/components/home/Nav.tsx     # menu complet + burger mobile + lien /admin discret
src/components/home/Footer.tsx  # liens vers toutes les pages
src/pages/Home.tsx              # retirer Nav/Footer (montés par PublicLayout) + <Seo/>
src/App.tsx                     # layout route + routes de pages (ajoutées au fil des tâches)
src/main.tsx                    # BrowserRouter → HashRouter (Task 18)
vite.config.ts                  # base: '/<repo>/' (Task 18)
public/images/*.webp            # nouvelles images optimisées
```

**Non touchés ce cycle :** `src/data/leads.ts`, `src/pages/admin/*`, `.github/`, git (cycle 2).

---

## Phase 0 — Fondations

### Task 1 : Modèle de données (types + formations + sessions)

**Files:**
- Modify: `src/data/types.ts`
- Modify: `src/data/formations.ts`
- Modify: `src/data/sessions.ts`

**Interfaces:**
- Produces: `Theme` (6 valeurs), `ProgrammeModule { titre: string; points: string[] }`, `Formation` enrichie (champs ci-dessous), `formations: Formation[]` (12 items), `sessions: Session[]` (~40 items). Consommés par toutes les pages.

- [ ] **Step 1 : Étendre `types.ts`**

Remplacer le type `Theme` et l'interface `Formation` par :

```ts
export type Theme =
  | 'Incendie'
  | 'Secourisme'
  | 'Gestes & postures'
  | 'Habilitations'
  | 'Travail en hauteur'
  | 'Prévention des risques'
export type Modalite = 'Inter' | 'Intra'
export type Public = 'B2B' | 'B2C'

export interface ProgrammeModule {
  titre: string
  points: string[]
}

export interface Formation {
  id: string
  slug: string
  titre: string
  theme: Theme
  accroche: string
  /** Durée affichée à titre indicatif (garde-fou éditorial) */
  duree: string
  modalites: Modalite[]
  publics: Public[]
  image: string
  imageAlt: string
  objectifs: string[]
  prerequis: string
  /** Description en texte libre du public visé */
  public: string
  programme: ProgrammeModule[]
  modalitesPedagogiques: string
  evaluation: string
  livrables: string[]
  /** Ex. « À partir de 180 € HT / stagiaire (indicatif) » */
  tarifIndicatif: string
  /** Mention accessibilité handicap (Qualiopi) */
  accessibilitePSH: string
  prix?: number
}
```

`Session` reste inchangé.

- [ ] **Step 2 : Enrichir les 6 formations existantes**

Pour chacune des 6 formations déjà présentes dans `formations.ts`, ajouter les nouveaux champs avec un contenu réaliste et sobre. **Gabarit complet** (à décliner pour chaque formation) — exemple sur `f2` SST Initial :

```ts
{
  id: 'f2',
  slug: 'sst-initial',
  titre: 'Sauveteur Secouriste du Travail (SST) — Initial',
  theme: 'Secourisme',
  accroche:
    'Les gestes qui comptent : protéger, examiner, alerter et secourir sur le lieu de travail.',
  duree: '14h — 2 jours (indicatif)',
  modalites: ['Inter', 'Intra'],
  publics: ['B2B', 'B2C'],
  image: '/images/formation-sst.webp',
  imageAlt: 'Exercice de massage cardiaque sur mannequin de formation',
  objectifs: [
    'Situer son rôle de sauveteur secouriste du travail dans l’entreprise',
    'Réaliser une protection adaptée et un examen de la victime',
    'Alerter les secours et transmettre un message clair',
    'Réaliser les gestes de premiers secours face aux détresses courantes',
  ],
  prerequis: 'Aucun prérequis. Formation ouverte à tout public.',
  public:
    'Salariés désignés SST, membres du personnel volontaires, particuliers souhaitant se former aux premiers secours.',
  programme: [
    {
      titre: 'Le sauvetage secourisme du travail',
      points: ['Rôle du SST', 'Cadre juridique', 'Chaîne de prévention'],
    },
    {
      titre: 'Protéger, examiner, alerter',
      points: ['Protection et dégagement d’urgence', 'Examen de la victime', 'Alerte et transmission'],
    },
    {
      titre: 'Secourir',
      points: ['Saignements et étouffements', 'Malaise et brûlures', 'Réanimation et défibrillation (DAE)'],
    },
  ],
  modalitesPedagogiques:
    'Alternance d’apports théoriques et de mises en situation pratiques sur mannequins et matériel dédié. Groupe de 4 à 10 participants (indicatif).',
  evaluation:
    'Évaluation continue des compétences selon le référentiel INRS. Délivrance d’un certificat SST (démo/illustratif).',
  livrables: [
    'Certificat SST (mention démo)',
    'Aide-mémoire des gestes de premiers secours',
    'Attestation de fin de formation',
  ],
  tarifIndicatif: 'À partir de 180 € HT / stagiaire (indicatif)',
  accessibilitePSH:
    'Formation accessible aux personnes en situation de handicap : contactez notre référent handicap pour étudier les adaptations nécessaires.',
},
```

Décliner ce gabarit pour `f1` (Équipier première intervention), `f3` (SST MAC), `f4` (Gestes & postures), `f5` (Habilitation H0-B0), `f6` (Évacuation guide/serre-file) — contenus cohérents avec chaque thème, durées « (indicatif) », tarifs « (indicatif) », aucune promesse absolue.

- [ ] **Step 3 : Ajouter les 6 nouvelles formations (`f7`–`f12`)**

Ajouter au tableau `formations`, même gabarit complet, ces 6 entrées (slugs/thèmes/publics imposés) :

| id | slug | titre | theme | modalites | publics | image (Task 3) |
|----|------|-------|-------|-----------|---------|-------|
| f7 | travail-en-hauteur | Travail en hauteur — Prévention des chutes | Travail en hauteur | Inter, Intra | B2B | /images/travail-hauteur.webp |
| f8 | port-du-harnais-epi-antichute | Port du harnais & EPI antichute | Travail en hauteur | Intra | B2B | /images/port-harnais.webp |
| f9 | risque-chimique-acd-cmr | Risque chimique — ACD / CMR | Prévention des risques | Inter, Intra | B2B | /images/risque-chimique.webp |
| f10 | recyclage-habilitation-electrique | Recyclage habilitation électrique | Habilitations | Inter, Intra | B2B | /images/recyclage-habilitation.webp |
| f11 | aipr-operateur | AIPR — Autorisation d'Intervention à Proximité des Réseaux | Habilitations | Inter | B2B | /images/aipr-reseaux.webp |
| f12 | document-unique-duerp | Document Unique (DUERP) — Évaluation des risques | Prévention des risques | Intra | B2B | /images/duerp-bureau.webp |

Contenu (`objectifs`, `programme`, etc.) réaliste par thème. Durées : hauteur 14h/2j, harnais 7h/1j, chimique 7h/1j, recyclage 7h/1j, AIPR 7h/1j, DUERP 7h/1j (tous « indicatif »).

- [ ] **Step 4 : Étendre `sessions.ts` à ~40 sessions**

Conserver la fonction `inDays(n)`. Remplacer le tableau `sessions` par ~40 entrées réparties de `inDays(2)` à `inDays(95)` (3 mois glissants), couvrant les 12 `formationId` (`f1`–`f12`) et des lieux variés (`Paris 12e` majoritaire, `Lyon`, `Marseille`, `Lille`, `Bordeaux`, `Nantes`, `Toulouse`, `Strasbourg`), `placesRestantes` entre 3 et 12. Chaque `formationId` doit apparaître ≥ 2 fois. Ids `s01`…`s40`.

- [ ] **Step 5 : Vérifier le build**

Run: `npm run build`
Expected: PASS (aucune erreur TS — tous les champs requis de `Formation` sont remplis pour les 12 entrées).

- [ ] **Step 6 : Point de validation** — les données compilent ; 12 formations, ~40 sessions. Pas d'écran à montrer (data), passer à Task 2.

---

### Task 2 : Données témoignages & formateurs

**Files:**
- Create: `src/data/temoignages.ts`
- Create: `src/data/formateurs.ts`

**Interfaces:**
- Produces: `temoignages: Temoignage[]`, `formateurs: Formateur[]` (types exportés ci-dessous). Consommés par Home (existant), `/a-propos`, `/entreprises`.

- [ ] **Step 1 : Créer `temoignages.ts`**

```ts
import type { Theme } from './types'

export interface Temoignage {
  id: string
  nom: string
  role: string
  entreprise?: string
  texte: string
  theme?: Theme
}

export const temoignages: Temoignage[] = [
  // 6 à 8 témoignages réalistes B2B + B2C, ton sobre, marqués implicitement « maquette »
  // Exemple :
  {
    id: 't1',
    nom: 'Sandrine M.',
    role: 'Responsable QHSE',
    entreprise: 'Logistique Île-de-France (fictif)',
    texte:
      'Organisation fluide et formateur à l’écoute. Nos équipes sont reparties avec des réflexes concrets sur la manipulation des extincteurs.',
    theme: 'Incendie',
  },
  // ... 5 à 7 autres (varier thèmes, B2B/B2C, lieux)
]
```

- [ ] **Step 2 : Créer `formateurs.ts`**

```ts
export interface Formateur {
  id: string
  nom: string
  role: string
  bio: string
  specialites: string[]
  photo: string        // ex. '/images/formateur-1.webp' (Task 3)
  photoAlt: string
}

export const formateurs: Formateur[] = [
  // 3 à 4 formateurs fictifs
  {
    id: 'form1',
    nom: 'Karim B.',
    role: 'Formateur incendie & évacuation',
    bio: 'Ancien sapeur-pompier volontaire, 12 ans de terrain (bio fictive — maquette).',
    specialites: ['Incendie', 'Évacuation', 'Manipulation extincteurs'],
    photo: '/images/formateur-1.webp',
    photoAlt: 'Portrait d’un formateur en sécurité incendie',
  },
  // ... 2 à 3 autres
]
```

- [ ] **Step 3 : Vérifier le build**

Run: `npm run build`
Expected: PASS.

- [ ] **Step 4 : Point de validation** — data OK, passer à Task 3.

---

### Task 3 : Pipeline images Pexels + lot d'images réelles

**Files:**
- Create: `tools/optimize-pexels.mjs`
- Create: `public/images/*.webp` (nouvelles)

**Interfaces:**
- Produces: fichiers WebP dans `public/images/` référencés par les `image`/`photo` des données (Task 1/2) et les pages.

- [ ] **Step 1 : Écrire `tools/optimize-pexels.mjs`**

S'inspirer des `tools/optimize-*.mjs` existants. Le script prend une liste `{ url, out }`, télécharge depuis le CDN Pexels, redimensionne (largeur max 1600) et convertit en WebP q80 vers `public/images/` :

```js
import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'
import path from 'node:path'

const OUT_DIR = path.resolve('public/images')

/** Remplir avec les IDs Pexels validés visuellement (voir Step 2). */
const images = [
  // { url: 'https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=1600', out: 'travail-hauteur.webp' },
]

await mkdir(OUT_DIR, { recursive: true })
for (const { url, out } of images) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Téléchargement échoué (${res.status}) : ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const outPath = path.join(OUT_DIR, out)
  await sharp(buf).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(outPath)
  const { size } = await stat(outPath)
  console.log(`✓ ${out} — ${Math.round(size / 1024)} Ko`)
}
```

- [ ] **Step 2 : Sourcer et vérifier chaque image**

Pour chaque entrée de la **shot list** ci-dessous : chercher une photo Pexels appropriée (via recherche web sur pexels.com), récupérer son ID, l'ajouter au tableau `images`, exécuter le script, **ouvrir le `.webp` généré et le vérifier visuellement** (sur-sujet, adulte, contexte pro sécurité). Rejeter et re-sourcer tout hors-sujet.

Shot list (noms de sortie imposés par les données Task 1/2) :
- `travail-hauteur.webp` (travail en hauteur / cordiste / échafaudage)
- `port-harnais.webp` (harnais antichute EPI)
- `risque-chimique.webp` (manipulation produits chimiques, EPI, étiquetage)
- `recyclage-habilitation.webp` (électricien coffret — peut réutiliser un visuel élec. distinct)
- `aipr-reseaux.webp` (travaux publics / réseaux enterrés / chantier)
- `duerp-bureau.webp` (réunion bureau / document / prévention)
- `formateur-1.webp`, `formateur-2.webp`, `formateur-3.webp` (+ `formateur-4.webp` si 4 formateurs) — portraits pro
- `entreprises-hero.webp` (réunion entreprise / poignée de main B2B)
- `apropos-equipe.webp` (équipe / ambiance formation)
- `contact-adresse.webp` (façade bureau / plan statique / ambiance Paris) — visuel du bloc coordonnées
- (optionnel) 2-3 visuels d'ambiance supplémentaires pour Home/Entreprises si besoin

Cible : **chaque fichier < 200 Ko**. Total visé ~20-26 visuels site entier (existants + nouveaux).

- [ ] **Step 3 : Vérifier tailles et cohérence**

Confirmer via la sortie console que chaque `.webp` fait < 200 Ko. Re-sourcer/recompresser si dépassement.

- [ ] **Step 4 : Point de validation utilisateur** — montrer la planche des nouvelles images. Attendre validation (refus possible d'un visuel hors-sujet) avant Task 4.

---

### Task 4 : Composant `FormationCard` factorisé

**Files:**
- Create: `src/components/ui/FormationCard.tsx`
- Modify: `src/components/ui/index.ts`
- Modify: `src/components/home/FormationsPhares.tsx`

**Interfaces:**
- Consumes: `Formation` (Task 1), `useReveal`, `Badge`, primitives.
- Produces: `FormationCard({ formation, index? })`. Consommé par `FormationsPhares` et `Catalogue` (Task 11), `FicheFormation` (Task 12, bloc « formations proches »).

- [ ] **Step 1 : Créer `FormationCard.tsx`** (extrait de `FormationsPhares`, généralisé)

```tsx
import { Link } from 'react-router-dom'
import { Badge } from './Badge'
import { useReveal } from '@/motion/useReveal'
import type { Formation } from '@/data/types'

export function FormationCard({ formation, index = 0 }: { formation: Formation; index?: number }) {
  const ref = useReveal<HTMLElement>({ delay: index * 0.08 })
  return (
    <article ref={ref} className="cut group flex flex-col border border-ink/25 bg-ivoire">
      <div className="h-48 overflow-hidden">
        <img
          src={formation.image}
          alt={formation.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2">
          <Badge>{formation.theme}</Badge>
          <Badge tone="violet">{formation.modalites.join(' / ')}</Badge>
        </div>
        <h3 className="font-grotesk mt-4 text-lg font-extrabold leading-snug">{formation.titre}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">{formation.accroche}</p>
        <div className="mt-auto flex items-center justify-between border-t border-ink/15 pt-4 text-sm">
          <span className="text-ink/70">⏱ {formation.duree}</span>
          <Link
            to={`/formations/${formation.slug}`}
            className="font-semibold text-orange hover:underline underline-offset-4"
          >
            Voir la fiche →
          </Link>
        </div>
      </div>
    </article>
  )
}
```

- [ ] **Step 2 : Exporter dans `ui/index.ts`**

Ajouter : `export { FormationCard } from './FormationCard'`

- [ ] **Step 3 : Refactorer `FormationsPhares.tsx`**

Supprimer la fonction locale `FormationCard` et l'import `type Formation`. Importer `FormationCard` depuis `@/components/ui`. Le `.map` reste identique (`<FormationCard key={f.id} formation={f} index={i} />`).

- [ ] **Step 4 : Vérifier build + visuel Home**

Run: `npm run build` → PASS. `npm run dev` → la section « formations les plus demandées » de Home est **inchangée visuellement**.

- [ ] **Step 5 : Point de validation** — aucune régression Home, passer à Task 5.

---

### Task 5 : Composant `<Seo />`

**Files:**
- Create: `src/components/Seo.tsx`

**Interfaces:**
- Produces: `Seo({ title, description? })` — set `document.title` et la meta description. Consommé par toutes les pages.

- [ ] **Step 1 : Créer `Seo.tsx`**

```tsx
import { useEffect } from 'react'

const SUFFIX = 'PEP Formations et Conseils'

export function Seo({ title, description }: { title: string; description?: string }) {
  useEffect(() => {
    document.title = `${title} — ${SUFFIX}`
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
  return null
}
```

- [ ] **Step 2 : Vérifier build**

Run: `npm run build` → PASS.

- [ ] **Step 3 : Point de validation** — composant prêt (branché aux pages plus tard), passer à Task 6.

---

### Task 6 : Composant `<Accordion />` accessible

**Files:**
- Create: `src/components/ui/Accordion.tsx`
- Modify: `src/components/ui/index.ts`

**Interfaces:**
- Produces: `Accordion({ items })` avec `items: { titre: string; points: string[] }[]`. Consommé par `FicheFormation` (Task 12) pour le programme.

- [ ] **Step 1 : Créer `Accordion.tsx`**

```tsx
import { useState, useId } from 'react'
import type { ProgrammeModule } from '@/data/types'

export function Accordion({ items }: { items: ProgrammeModule[] }) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()
  return (
    <div className="divide-y divide-ink/15 border border-ink/25 cut-sm bg-ivoire">
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${baseId}-btn-${i}`
        const panelId = `${baseId}-panel-${i}`
        return (
          <div key={i}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-grotesk font-extrabold hover:bg-ink/5"
              >
                <span>{item.titre}</span>
                <span aria-hidden="true" className="text-orange">{isOpen ? '–' : '+'}</span>
              </button>
            </h3>
            {isOpen && (
              <div id={panelId} role="region" aria-labelledby={btnId} className="px-5 pb-5">
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-ink/75">
                  {item.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
```

- [ ] **Step 2 : Exporter dans `ui/index.ts`**

Ajouter : `export { Accordion } from './Accordion'`

- [ ] **Step 3 : Vérifier build**

Run: `npm run build` → PASS.

- [ ] **Step 4 : Point de validation** — passer à Task 7.

---

### Task 7 : Nav — menu complet + burger mobile

**Files:**
- Modify: `src/components/home/Nav.tsx`

**Interfaces:**
- Consumes: `Button`. Produces: `Nav` (même export, signature inchangée — consommé par `PublicLayout` Task 10).

- [ ] **Step 1 : Réécrire `Nav.tsx`**

Menu desktop complet + panneau mobile (burger) accessible. Liste de liens : Formations, Sessions, Entreprises, À propos, Contact. Lien discret vers `/admin` (cible cycle 2 — pour l'instant mène à 404, acceptable).

```tsx
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui'

const links = [
  { to: '/formations', label: 'Formations' },
  { to: '/sessions', label: 'Sessions' },
  { to: '/entreprises', label: 'Entreprises' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Fermer le panneau à chaque navigation
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <nav
      aria-label="Navigation principale"
      className="sticky top-0 z-50 border-b border-ink/20 bg-creme/90 backdrop-blur-sm"
    >
      <div className="mx-auto flex min-h-20 w-[min(100%-3rem,1400px)] items-center justify-between gap-6">
        <Link to="/" aria-label="PEP Formations — accueil" className="block w-[clamp(160px,16vw,230px)]">
          <img src="/brand/pep-logo-long.svg" alt="PEP Formations et Conseils" className="mix-blend-multiply" />
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-8 text-[0.8rem] font-semibold uppercase tracking-[0.08em] md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="border-b border-transparent pb-1 hover:border-current">
              {l.label}
            </Link>
          ))}
          <Button href="/contact" variant="orange" className="px-5 py-3 text-[0.8rem]">
            Demander un devis
          </Button>
        </div>

        {/* Burger mobile */}
        <button
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-ink/25 md:hidden"
        >
          <span aria-hidden className={`h-0.5 w-6 bg-ink transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span aria-hidden className={`h-0.5 w-6 bg-ink transition ${open ? 'opacity-0' : ''}`} />
          <span aria-hidden className={`h-0.5 w-6 bg-ink transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </div>

      {/* Panneau mobile */}
      {open && (
        <div id="menu-mobile" className="border-t border-ink/15 bg-creme md:hidden">
          <div className="mx-auto flex w-[min(100%-3rem,1400px)] flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="border-b border-ink/10 py-3 text-sm font-semibold uppercase tracking-[0.08em]"
              >
                {l.label}
              </Link>
            ))}
            <Button href="/contact" variant="orange" className="mt-3 w-fit px-5 py-3 text-[0.8rem]">
              Demander un devis
            </Button>
            <Link to="/admin" className="mt-4 text-xs text-ink/40 hover:text-ink/70">
              Espace admin (démo)
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
```

- [ ] **Step 2 : Vérifier build + visuel (desktop & mobile)**

Run: `npm run build` → PASS. `npm run dev` : menu desktop complet ; en < 768px, burger ouvre/ferme le panneau, focus visible, `Échap`/clic lien ferme.

- [ ] **Step 3 : Point de validation utilisateur** — montrer Nav desktop + mobile ouverte. Valider avant Task 8.

---

### Task 8 : Footer — liens complets

**Files:**
- Modify: `src/components/home/Footer.tsx`

- [ ] **Step 1 : Étendre la liste `navLinks`**

Remplacer `navLinks` par (garder la structure de rendu existante) :

```tsx
const navLinks = [
  { to: '/formations', label: 'Formations' },
  { to: '/sessions', label: 'Sessions' },
  { to: '/entreprises', label: 'Entreprises' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact & devis' },
  { to: '/mentions-legales', label: 'Mentions légales' },
  { to: '/confidentialite', label: 'Confidentialité' },
]
```

- [ ] **Step 2 : Vérifier build + visuel** — Run: `npm run build` → PASS ; Footer affiche tous les liens.

- [ ] **Step 3 : Point de validation** — passer à Task 9.

---

### Task 9 : Page 404 (`NotFound`)

**Files:**
- Create: `src/pages/NotFound.tsx`

**Interfaces:**
- Consumes: `Button`, `PulseLine`, `Seo`. Produces: `NotFound` (default export). Consommé par `App.tsx` (route `*`, Task 10) et `FicheFormation` (slug inconnu, Task 12).

- [ ] **Step 1 : Créer `NotFound.tsx`**

```tsx
import { Link } from 'react-router-dom'
import { Button, PulseLine } from '@/components/ui'
import { Seo } from '@/components/Seo'

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-creme text-ink">
      <Seo title="Page introuvable (404)" />
      <div className="mx-auto w-[min(100%-3rem,1400px)] py-24 text-center">
        <p className="font-grotesk text-sm font-extrabold uppercase tracking-[0.2em] text-orange">Erreur 404</p>
        <h1 className="display text-hero title-signal mx-auto mt-6 w-fit text-left">
          Page
          <br />
          introuvable.
        </h1>
        <div className="mx-auto mt-8 max-w-md text-ink/70">
          <PulseLine className="mx-auto mb-6 w-40 text-turquoise" />
          <p>La page demandée n’existe pas ou a été déplacée. Reprenons la navigation.</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/" variant="ink">Retour à l’accueil</Button>
          <Button href="/formations" variant="outline">Voir le catalogue</Button>
          <Link to="/contact" className="self-center font-semibold text-orange hover:underline underline-offset-4">
            Nous contacter →
          </Link>
        </div>
      </div>
    </main>
  )
}
```

> Note : vérifier la signature réelle de `PulseLine` dans `src/components/ui/Bolt.tsx` ; adapter les props (`className`) si nécessaire. Si `PulseLine` n'accepte pas `className`, l'envelopper dans un `<div>`.

- [ ] **Step 2 : Vérifier build** — Run: `npm run build` → PASS.

- [ ] **Step 3 : Point de validation** — (rendu montré en Task 10 une fois routé) passer à Task 10.

---

### Task 10 : Chrome partagé — `PublicLayout`, routing, refactor Home

**Files:**
- Create: `src/components/layout/ScrollToTop.tsx`
- Create: `src/components/layout/PageTransition.tsx`
- Create: `src/components/layout/PublicLayout.tsx`
- Modify: `src/App.tsx`
- Modify: `src/pages/Home.tsx`

**Interfaces:**
- Consumes: `Nav`, `Footer`, `Outlet`. Produces: `PublicLayout`. `App.tsx` monte le layout route ; les pages suivantes (Task 11+) ajoutent leur `<Route>` enfant.

- [ ] **Step 1 : `ScrollToTop.tsx`**

```tsx
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])
  return null
}
```

- [ ] **Step 2 : `PageTransition.tsx`** (fade léger, fallback reduced-motion)

```tsx
import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { prefersReducedMotion } from '@/motion/LenisProvider'

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    const el = ref.current
    el.style.opacity = '0'
    el.style.transform = 'translateY(8px)'
    const id = requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.4s ease, transform 0.4s ease'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    })
    return () => cancelAnimationFrame(id)
  }, [pathname])
  return <div ref={ref}>{children}</div>
}
```

- [ ] **Step 3 : `PublicLayout.tsx`**

```tsx
import { Outlet } from 'react-router-dom'
import { Nav } from '@/components/home/Nav'
import { Footer } from '@/components/home/Footer'
import { ScrollToTop } from './ScrollToTop'
import { PageTransition } from './PageTransition'

export function PublicLayout() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      <PageTransition>
        <Outlet />
      </PageTransition>
      <Footer />
    </>
  )
}
```

- [ ] **Step 4 : Réécrire `App.tsx`** (layout route ; seules les routes existantes montées ; les suivantes s'ajouteront)

```tsx
import { Routes, Route } from 'react-router-dom'
import { LenisProvider } from '@/motion/LenisProvider'
import { PublicLayout } from '@/components/layout/PublicLayout'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'
import DesignSystem from '@/pages/DesignSystem'
import DirectionTAFA from '@/pages/DirectionTAFA'

export default function App() {
  return (
    <LenisProvider>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          {/* Les pages publiques s'ajoutent ici au fil des tâches 11-17 */}
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/design" element={<DesignSystem />} />
        <Route path="/direction" element={<DirectionTAFA />} />
      </Routes>
    </LenisProvider>
  )
}
```

- [ ] **Step 5 : Refactorer `Home.tsx`** — retirer `<Nav/>` et `<Footer/>` (désormais dans le layout) et leurs imports. Ajouter en tête du rendu `<Seo title="Formations sécurité au travail" description="Organisme de formation sécurité au travail pour entreprises et particuliers, partout en France (maquette de démonstration)." />`. Ne **rien** changer d'autre (sections validées).

- [ ] **Step 6 : Vérifier build + parcours**

Run: `npm run build` → PASS. `npm run dev` :
- `/` : Nav + sections + Footer, une seule Nav/Footer (pas de doublon).
- Une URL inconnue (`/xyz`) : 404 soignée, avec Nav + Footer.
- Changement de route : scroll remonte en haut ; léger fade.

- [ ] **Step 7 : Point de validation utilisateur** — montrer Home (inchangée) + 404 routée. Valider avant Phase 1.

---

## Phase 1 — Cœur public

### Task 11 : `/formations` — Catalogue filtrable

**Files:**
- Create: `src/pages/Catalogue.tsx`
- Modify: `src/App.tsx` (ajouter la route)

**Interfaces:**
- Consumes: `formations` (Task 1), `FormationCard` (Task 4), `Seo`, `Badge`/`Button`, `Theme`/`Modalite`/`Public`.

- [ ] **Step 1 : Créer `Catalogue.tsx`**

Structure : `<Seo/>` ; en-tête (`.display .title-signal` « Catalogue / des formations. ») ; barre de recherche (input contrôlé, filtre `titre` insensible casse) ; 3 groupes de filtres **toggle** (thème / public / modalité) via boutons `aria-pressed` ; compteur de résultats + bouton « Réinitialiser » ; grille `FormationCard` ; **état vide** soigné si 0 résultat.

Logique de filtrage (état local) :

```tsx
import { useMemo, useState } from 'react'
import { Seo } from '@/components/Seo'
import { FormationCard } from '@/components/ui'
import { formations } from '@/data/formations'
import type { Theme, Modalite, Public } from '@/data/types'

const THEMES: Theme[] = ['Incendie', 'Secourisme', 'Gestes & postures', 'Habilitations', 'Travail en hauteur', 'Prévention des risques']
const PUBLICS: Public[] = ['B2B', 'B2C']
const MODALITES: Modalite[] = ['Inter', 'Intra']

export default function Catalogue() {
  const [q, setQ] = useState('')
  const [themes, setThemes] = useState<Theme[]>([])
  const [publics, setPublics] = useState<Public[]>([])
  const [modalites, setModalites] = useState<Modalite[]>([])

  const toggle = <T,>(list: T[], set: (v: T[]) => void, value: T) =>
    set(list.includes(value) ? list.filter((x) => x !== value) : [...list, value])

  const reset = () => { setQ(''); setThemes([]); setPublics([]); setModalites([]) }

  const results = useMemo(
    () =>
      formations.filter((f) => {
        const okQ = f.titre.toLowerCase().includes(q.trim().toLowerCase())
        const okTheme = themes.length === 0 || themes.includes(f.theme)
        const okPublic = publics.length === 0 || publics.some((p) => f.publics.includes(p))
        const okMod = modalites.length === 0 || modalites.some((m) => f.modalites.includes(m))
        return okQ && okTheme && okPublic && okMod
      }),
    [q, themes, publics, modalites],
  )
  // ... rendu : filtres (map THEMES/PUBLICS/MODALITES → boutons aria-pressed appelant toggle),
  //     compteur `{results.length} formation(s)`, bouton reset, grille, état vide.
}
```

Rendu d'un groupe de filtres (gabarit, à répliquer pour publics/modalités) :

```tsx
<div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par thématique">
  {THEMES.map((t) => {
    const active = themes.includes(t)
    return (
      <button
        key={t}
        type="button"
        aria-pressed={active}
        onClick={() => toggle(themes, setThemes, t)}
        className={`cut-sm border px-3 py-1.5 text-sm ${active ? 'border-orange bg-orange text-white' : 'border-ink/25 hover:border-ink/50'}`}
      >
        {t}
      </button>
    )
  })}
</div>
```

Grille + état vide :

```tsx
{results.length === 0 ? (
  <div className="cut border border-ink/25 bg-ivoire p-10 text-center">
    <p className="font-grotesk text-lg font-extrabold">Aucune formation ne correspond.</p>
    <p className="mt-2 text-ink/65">Élargissez vos critères ou réinitialisez les filtres.</p>
    <button onClick={reset} className="mt-4 font-semibold text-orange hover:underline underline-offset-4">Réinitialiser →</button>
  </div>
) : (
  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {results.map((f, i) => <FormationCard key={f.id} formation={f} index={i} />)}
  </div>
)}
```

- [ ] **Step 2 : Ajouter la route** dans `App.tsx`, sous le layout :
`<Route path="/formations" element={<Catalogue />} />` (+ `import Catalogue from '@/pages/Catalogue'`).

- [ ] **Step 3 : Vérifier build + interactions**

Run: `npm run build` → PASS. `npm run dev` sur `/formations` : filtres combinables mettent à jour la grille sans rechargement ; compteur correct ; reset ; état vide ; recherche titre ; boutons filtres au clavier + focus visible ; responsive 1→2→3 colonnes.

- [ ] **Step 4 : Point de validation utilisateur** — screenshot catalogue (filtres actifs + état vide). Valider avant Task 12.

---

### Task 12 : `/formations/:slug` — Fiche formation

**Files:**
- Create: `src/pages/FicheFormation.tsx`
- Modify: `src/App.tsx` (ajouter la route)

**Interfaces:**
- Consumes: `useParams`, `formations`, `sessions`, `FormationCard`, `Accordion` (Task 6), `Badge`/`Button`, `Seo`, `NotFound` (Task 9).

- [ ] **Step 1 : Créer `FicheFormation.tsx`**

```tsx
import { useParams, Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Badge, Button, Accordion, FormationCard } from '@/components/ui'
import { formations } from '@/data/formations'
import { sessions } from '@/data/sessions'
import NotFound from './NotFound'

export default function FicheFormation() {
  const { slug } = useParams()
  const formation = formations.find((f) => f.slug === slug)
  if (!formation) return <NotFound />

  const sessionsFormation = sessions
    .filter((s) => s.formationId === formation.id)
    .sort((a, b) => a.date.localeCompare(b.date))
  const proches = formations.filter((f) => f.theme === formation.theme && f.id !== formation.id).slice(0, 3)

  return (
    <main className="bg-creme text-ink">
      <Seo title={formation.titre} description={formation.accroche} />
      {/* Fil d'ariane */}
      <nav aria-label="Fil d'ariane" className="mx-auto w-[min(100%-3rem,1400px)] pt-8 text-sm text-ink/60">
        <Link to="/" className="hover:text-orange">Accueil</Link> ·{' '}
        <Link to="/formations" className="hover:text-orange">Formations</Link> ·{' '}
        <span aria-current="page" className="text-ink">{formation.titre}</span>
      </nav>
      {/* Hero + sections (voir Steps 2-4) */}
    </main>
  )
}
```

- [ ] **Step 2 : Hero** (image + titre + badges + durée + CTA prérempli). Ajouter dans `<main>` :

```tsx
<section className="mx-auto grid w-[min(100%-3rem,1400px)] gap-10 py-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
  <div className="cut overflow-hidden border border-ink/25">
    <img src={formation.image} alt={formation.imageAlt} className="h-full w-full object-cover" />
  </div>
  <div>
    <div className="flex flex-wrap gap-2">
      <Badge>{formation.theme}</Badge>
      <Badge tone="violet">{formation.modalites.join(' / ')}</Badge>
      {formation.publics.map((p) => <Badge key={p} tone="turquoise">{p}</Badge>)}
    </div>
    <h1 className="display text-section title-signal mt-5">{formation.titre}</h1>
    <p className="mt-4 max-w-prose text-ink/75">{formation.accroche}</p>
    <p className="mt-4 text-sm text-ink/60">⏱ {formation.duree}</p>
    <div className="mt-6 flex flex-wrap gap-4">
      <Button href={`/contact?formation=${formation.slug}`} variant="orange">Demander un devis</Button>
      <span className="self-center text-sm text-ink/60">{formation.tarifIndicatif}</span>
    </div>
  </div>
</section>
```

- [ ] **Step 3 : Corps** — objectifs (liste), prérequis, public visé, **programme via `<Accordion items={formation.programme} />`**, modalités pédagogiques, évaluation, livrables (liste), bloc conformité + `accessibilitePSH`. Utiliser des sous-titres `font-grotesk font-extrabold` et des listes `list-disc`. Marquer les mentions « (démo/illustratif) » là où pertinent. Largeur de lecture confortable (`max-w-prose` pour les blocs texte).

- [ ] **Step 4 : Sessions de cette formation + formations proches**

```tsx
<section className="mx-auto w-[min(100%-3rem,1400px)] py-12">
  <h2 className="display text-section title-signal">Prochaines sessions.</h2>
  {sessionsFormation.length === 0 ? (
    <p className="mt-6 text-ink/60">Aucune session programmée pour le moment. <Link to="/contact" className="text-orange hover:underline">Demandez une date →</Link></p>
  ) : (
    <ul className="mt-6 space-y-3">
      {sessionsFormation.map((s) => (
        <li key={s.id} className="cut-sm flex flex-wrap items-center justify-between gap-4 border border-ink/25 bg-ivoire p-5">
          <span>{new Date(s.date + 'T00:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} · {s.lieu}</span>
          <span className="flex items-center gap-4">
            <Badge tone="turquoise">{s.placesRestantes} places</Badge>
            <Link to={`/contact?formation=${formation.slug}&date=${s.date}`} className="text-sm font-semibold text-orange hover:underline underline-offset-4">Pré-réserver →</Link>
          </span>
        </li>
      ))}
    </ul>
  )}
</section>
{proches.length > 0 && (
  <section className="mx-auto w-[min(100%-3rem,1400px)] py-12">
    <h2 className="display text-section title-signal">Formations proches.</h2>
    <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {proches.map((f, i) => <FormationCard key={f.id} formation={f} index={i} />)}
    </div>
  </section>
)}
```

- [ ] **Step 5 : Ajouter la route** dans `App.tsx` : `<Route path="/formations/:slug" element={<FicheFormation />} />` (import).

- [ ] **Step 6 : Vérifier build + parcours**

Run: `npm run build` → PASS. `npm run dev` : `/formations/sst-initial` rend la fiche complète ; accordéon clavier-accessible ; CTA mène à `/contact?formation=sst-initial` ; « Pré-réserver » ajoute `&date=` ; slug bidon (`/formations/xxx`) → 404. Depuis le catalogue, « Voir la fiche → » ouvre la bonne fiche.

- [ ] **Step 7 : Point de validation utilisateur** — screenshot fiche. Valider avant Task 13.

---

### Task 13 : `/sessions` — Calendrier multi-mois + liste

**Files:**
- Create: `src/pages/Sessions.tsx`
- Modify: `src/App.tsx` (route)

**Interfaces:**
- Consumes: `sessions`, `formations`, `Badge`/`Button`/`Card`, `Seo`. Réutilise la logique calendrier de `SessionsTeaser` en ajoutant la navigation mois.

- [ ] **Step 1 : Créer `Sessions.tsx`** — deux vues (onglets **Calendrier** / **Liste**), état local.

Constantes partagées (copiées de `SessionsTeaser` : `moisFr`, `joursFr`, helper `formationBySlug`/`formationTitre`). Calendrier avec **navigation mois** :

```tsx
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Badge, Card } from '@/components/ui'
import { sessions } from '@/data/sessions'
import { formations } from '@/data/formations'

const moisFr = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']
const joursFr = ['L','M','M','J','V','S','D']
const byId = (id: string) => formations.find((f) => f.id === id)

export default function Sessions() {
  const today = new Date()
  const [view, setView] = useState<'calendrier' | 'liste'>('calendrier')
  const [cursor, setCursor] = useState({ year: today.getFullYear(), month: today.getMonth() })

  const sessionsByDay = useMemo(() => {
    const map = new Map<string, typeof sessions>()
    for (const s of sessions) { const l = map.get(s.date) ?? []; l.push(s); map.set(s.date, l) }
    return map
  }, [])

  const daysInMonth = new Date(cursor.year, cursor.month + 1, 0).getDate()
  const offset = (new Date(cursor.year, cursor.month, 1).getDay() + 6) % 7
  const monthKey = `${cursor.year}-${String(cursor.month + 1).padStart(2, '0')}`
  const firstDayThisMonth = sessions.filter((s) => s.date.startsWith(monthKey)).sort((a,b)=>a.date.localeCompare(b.date))[0]?.date ?? null
  const [selected, setSelected] = useState<string | null>(firstDayThisMonth)

  const prevMonth = () => setCursor((c) => c.month === 0 ? { year: c.year - 1, month: 11 } : { year: c.year, month: c.month - 1 })
  const nextMonth = () => setCursor((c) => c.month === 11 ? { year: c.year + 1, month: 0 } : { year: c.year, month: c.month + 1 })
  // ... rendu (voir Steps 2-3)
}
```

- [ ] **Step 2 : Vue calendrier** — reprendre la grille de jours de `SessionsTeaser` (mêmes classes, `bg-orange`/`text-white` sélection, point `bg-turquoise`), avec en-tête mois + **boutons ‹ / ›** (`aria-label="Mois précédent/suivant"`) appelant `prevMonth`/`nextMonth`. Le panneau « sessions du jour » reprend celui de `SessionsTeaser`, mais chaque lien pré-réservation devient `/contact?formation=<slug>&date=<iso>` (résoudre le slug via `byId(s.formationId)?.slug`).

- [ ] **Step 3 : Vue liste** — toutes les sessions à venir triées par date, avec filtres **thème** (select) et **lieu** (select). Chaque ligne : date + formation + lieu + `Badge` places + lien pré-réservation préremplie.

```tsx
const [theme, setTheme] = useState('')
const [lieu, setLieu] = useState('')
const lieux = [...new Set(sessions.map((s) => s.lieu))].sort()
const liste = sessions
  .filter((s) => { const f = byId(s.formationId); return (!theme || f?.theme === theme) && (!lieu || s.lieu === lieu) })
  .sort((a, b) => a.date.localeCompare(b.date))
```

Onglets accessibles (`role="tablist"`/`aria-selected`, ou boutons `aria-pressed`).

- [ ] **Step 4 : Ajouter la route** : `<Route path="/sessions" element={<Sessions />} />` (import).

- [ ] **Step 5 : Vérifier build + interactions**

Run: `npm run build` → PASS. `npm run dev` sur `/sessions` : navigation mois précédent/suivant fonctionne ; sélection jour → sessions du jour ; bascule liste ↔ calendrier ; filtres liste ; liens pré-réservation préremplis ; clavier + focus sur jours, onglets, boutons mois.

- [ ] **Step 6 : Point de validation utilisateur** — screenshot calendrier (2 mois) + liste filtrée. Valider avant Task 14.

---

### Task 14 : `/contact` — Devis simulé B2B/B2C

**Files:**
- Create: `src/pages/Contact.tsx`
- Modify: `src/App.tsx` (route)

**Interfaces:**
- Consumes: `useSearchParams`, `formations`, `Button`/`Badge`, `Seo`. Formulaire **simulé** (aucun envoi).

- [ ] **Step 1 : Créer `Contact.tsx`** — toggle B2B/B2C, champs, validation, écran succès.

```tsx
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '@/components/Seo'
import { Button } from '@/components/ui'
import { formations } from '@/data/formations'

type Cible = 'B2B' | 'B2C'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TEL_RE = /^(?:\+33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/

export default function Contact() {
  const [params] = useSearchParams()
  const prefillSlug = params.get('formation') ?? ''
  const [cible, setCible] = useState<Cible>('B2B')
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    nom: '', email: '', tel: '', entreprise: '', siret: '',
    formation: prefillSlug, message: '', consent: false,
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
    if (validate()) setSent(true)   // simulation : aucun envoi réseau
  }
  // ... rendu (voir Steps 2-3)
}
```

- [ ] **Step 2 : Rendu formulaire** — bandeau « Formulaire simulé (maquette) — aucun envoi réel ». Toggle B2B/B2C (boutons `aria-pressed`). Champs : nom, email, téléphone, [entreprise + SIRET si B2B], `<select>` formation (options = `formations.map` avec `value={f.slug}`, présélection `prefillSlug`), message, case consentement RGPD. Erreurs inline `aria-invalid`/`aria-describedby`. Bloc coordonnées (adresse + tel + mail, image `contact-adresse.webp`).

Gabarit d'un champ avec erreur :

```tsx
<label className="block">
  <span className="font-grotesk text-sm font-extrabold">Email *</span>
  <input
    type="email"
    value={form.email}
    onChange={(e) => setForm({ ...form, email: e.target.value })}
    aria-invalid={!!errors.email}
    aria-describedby={errors.email ? 'err-email' : undefined}
    className="mt-1 w-full border border-ink/25 bg-ivoire px-3 py-2.5 focus-visible:border-orange"
  />
  {errors.email && <span id="err-email" className="mt-1 block text-sm text-orange">{errors.email}</span>}
</label>
```

- [ ] **Step 3 : Écran de succès simulé** (remplace le formulaire quand `sent`) :

```tsx
if (sent) {
  return (
    <main className="mx-auto w-[min(100%-3rem,1400px)] py-24 text-center">
      <Seo title="Demande enregistrée" />
      <h1 className="display text-section title-signal mx-auto w-fit text-left">Demande<br />enregistrée.</h1>
      <p className="mt-6 text-ink/70">Votre demande a bien été prise en compte. <strong>(Maquette — aucun envoi réel.)</strong></p>
      <Button href="/formations" variant="ink" className="mt-8">Retour au catalogue</Button>
    </main>
  )
}
```

- [ ] **Step 4 : Ajouter la route** : `<Route path="/contact" element={<Contact />} />` (import).

- [ ] **Step 5 : Vérifier build + validation**

Run: `npm run build` → PASS. `npm run dev` : `/contact?formation=sst-initial` présélectionne la formation ; toggle B2B affiche entreprise/SIRET, B2C les masque ; soumission invalide → erreurs inline ; soumission valide → écran succès ; aucun appel réseau (vérifier onglet Network vide). Depuis une fiche/session, le préremplissage fonctionne.

- [ ] **Step 6 : Point de validation utilisateur** — screenshots (formulaire B2B + B2C, erreurs, succès). Valider avant Phase 2.

---

## Phase 2 — Pages secondaires

### Task 15 : `/entreprises` — Landing B2B

**Files:**
- Create: `src/pages/Entreprises.tsx`
- Modify: `src/App.tsx` (route)

**Interfaces:**
- Consumes: `SectionPanel`, `GlassCard`, `Counter`, `Kicker`, `Button`, `Seo`, `temoignages`.

- [ ] **Step 1 : Créer `Entreprises.tsx`** — sections :
  1. Hero B2B (image `entreprises-hero.webp`, titre `.display .title-signal`, CTA « Demander un devis » → `/contact`).
  2. Intra vs Inter (2 `GlassCard`).
  3. **Processus en 4 étapes** (grille numérotée : Prise de contact → Cadrage besoin → Session sur-mesure → Suivi/attestation).
  4. Secteurs desservis (liste/tags).
  5. Logos clients **fictifs** (blocs texte marqués « logos illustratifs — maquette »).
  6. Chiffres illustratifs (`Counter`, marqués « illustratif »).
  7. CTA final devis (`SectionPanel tone="violet"`).
  Utiliser violet pour l'identité B2B, orange pour les CTA uniquement.

- [ ] **Step 2 : Route** : `<Route path="/entreprises" element={<Entreprises />} />` (import).

- [ ] **Step 3 : Build + visuel** — Run: `npm run build` → PASS ; page cohérente, responsive.

- [ ] **Step 4 : Point de validation utilisateur** — screenshot. Valider avant Task 16.

---

### Task 16 : `/a-propos`

**Files:**
- Create: `src/pages/APropos.tsx`
- Modify: `src/App.tsx` (route)

**Interfaces:**
- Consumes: `formateurs` (Task 2), `Counter`, `Badge`, `Seo`.

- [ ] **Step 1 : Créer `APropos.tsx`** — sections : mission (texte), valeurs (3-4 cartes), **formateurs** (grille : `photo` + `nom` + `role` + `bio` + `specialites` en `Badge`), Qualiopi (encart mention **fictive** explicite « certification illustrative — maquette »), chiffres illustratifs (`Counter`, marqués). Image `apropos-equipe.webp`.

- [ ] **Step 2 : Route** : `<Route path="/a-propos" element={<APropos />} />` (import).

- [ ] **Step 3 : Build + visuel** — Run: `npm run build` → PASS ; portraits formateurs affichés (images Task 3).

- [ ] **Step 4 : Point de validation utilisateur** — screenshot. Valider avant Task 17.

---

### Task 17 : `/mentions-legales` + `/confidentialite`

**Files:**
- Create: `src/pages/MentionsLegales.tsx`
- Create: `src/pages/Confidentialite.tsx`
- Modify: `src/App.tsx` (2 routes)

- [ ] **Step 1 : Créer les 2 pages texte** — mise en page lecture (`max-w-prose mx-auto`), en-tête `.display .title-signal`, bandeau « Contenu type — maquette de démonstration ». Contenu : éditeur (PEP Formations et Conseils, coordonnées officielles, SIRET), hébergement (mention générique), propriété intellectuelle, données personnelles (RGPD générique + « aucune donnée réellement collectée — maquette ») pour Confidentialité.

- [ ] **Step 2 : Routes** : ajouter `<Route path="/mentions-legales" .../>` et `<Route path="/confidentialite" .../>` (imports).

- [ ] **Step 3 : Build + visuel** — Run: `npm run build` → PASS ; liens Footer mènent aux 2 pages.

- [ ] **Step 4 : Point de validation** — passer à Phase 3.

---

## Phase 3 — Prépa routing / finitions

### Task 18 : HashRouter + base Vite + passe finale

**Files:**
- Modify: `src/main.tsx`
- Modify: `vite.config.ts`

**Interfaces:**
- Consumes: tout ce qui précède. Produces: build déployable sur GitHub Pages (déploiement effectif = cycle 2).

- [ ] **Step 1 : Basculer sur `HashRouter`** dans `main.tsx` — remplacer `BrowserRouter` par `HashRouter` (import et usage). Rien d'autre à changer (les `<Link>`/`useSearchParams`/`useParams` sont compatibles).

- [ ] **Step 2 : Ajouter `base` dans `vite.config.ts`** :

```ts
export default defineConfig({
  base: '/pep-formations/', // ⚠ à ajuster au nom réel du repo au moment du déploiement (cycle 2)
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
})
```

- [ ] **Step 3 : Passe finale a11y / responsive / build**

Parcourir toutes les routes en `npm run dev` (mobile ET desktop) :
- Chaque page a un `<Seo/>` (titre onglet correct).
- Un seul `<h1>` par page, landmarks présents, focus visible partout, `alt` sur toutes les images, contrastes AA.
- Calendrier, filtres, accordéon, burger, onglets, formulaire : **navigables au clavier**.
- `prefers-reduced-motion` : activer dans le navigateur → transitions/reveals désactivés, pas de scroll fluide.
- Aucune image > 200 Ko ; aucune `<img>` sans `alt` ; `loading="lazy"` sauf hero.

- [ ] **Step 4 : Build de production complet**

Run: `npm run build && npm run preview`
Expected: build PASS ; en `preview`, toutes les routes fonctionnent avec les URLs `/#/...` (rafraîchir une page profonde comme `/#/formations/sst-initial` ne produit pas de 404).

- [ ] **Step 5 : Point de validation utilisateur final (cycle 1)** — revue complète des parcours publics (mobile + desktop). Valider la fin du cycle site public.

> **Suite (cycle 2)** : nouveau brainstorming → spec → plan pour l'**espace admin fictif** (`/admin/*`, `leads.ts`), puis **déploiement** (git init, `.gitignore`, GitHub Actions, push, activation Pages, ajustement `base` au nom réel du repo).

---

## Self-Review (couverture spec)

- **§2.1 Layout route** → Task 10. **§2.2 composants transverses** → Tasks 4 (FormationCard), 5 (Seo), 6 (Accordion), 10 (layout/ScrollToTop/PageTransition). **§2.3 état/query params** → Tasks 11/13/14.
- **§3.1 types** → Task 1. **§3.2 12 formations** → Task 1. **§3.3 ~40 sessions** → Task 1. **§3.4 temoignages/formateurs** → Task 2. `leads.ts` = hors périmètre (cycle 2). ✓
- **§4.1 catalogue** → Task 11. **§4.2 fiche** → Task 12. **§4.3 sessions** → Task 13. **§4.4 contact** → Task 14. **§4.5 entreprises** → Task 15. **§4.6 à-propos** → Task 16. **§4.7 mentions/confidentialité** → Task 17. **§4.8 404** → Task 9 (+ routage Task 10). ✓
- **§5 transverses** → Global Constraints + passe finale Task 18. **§6 images** → Task 3. **§7 routing/base** → Task 18. ✓
- **Nav complète + burger + lien /admin** → Task 7. **Footer complet** → Task 8. **Refactor Home** → Task 10. ✓

Aucune section du spec sans tâche. Types cohérents (`Formation`/`ProgrammeModule`/`Theme` définis en Task 1, consommés tels quels ensuite ; `FormationCard`/`Accordion`/`Seo` signatures stables).
