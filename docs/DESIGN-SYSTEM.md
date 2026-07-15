# Design System « PEP Impulse » — Référence (TA-FA-M2)

Référence technique complète du design system. Source de vérité des tokens : `src/styles/global.css`.
Direction validée : **TA** (Montserrat ExtraBold, proche du logo) · **FA** (sharp editorial) · **M2** (accent Signal) · **C1** (crème solaire).

---

## 1. Couleurs (tokens `@theme` → classes Tailwind)

| Token | Hex | Classes Tailwind | Usage |
|---|---|---|---|
| `--color-creme` | `#F4EFE7` | `bg-creme` `text-creme` | Fond principal |
| `--color-ivoire` | `#FFFDF8` | `bg-ivoire` | Cartes, surfaces claires |
| `--color-ink` | `#171320` | `bg-ink` `text-ink` `border-ink` | Chapitres sombres, texte, footer |
| `--color-violet` | `#5B2E91` | `bg-violet` `text-violet` `from-violet` | Identité, sections B2B |
| `--color-violet-deep` | `#3D1D66` | `to-violet-deep` | Dégradés violets |
| `--color-orange` | `#EC520B` | `bg-orange` | **ACTION UNIQUEMENT** — fond des CTA, avec texte `ink` |
| `--color-orange-deep` | `#B73700` | `text-orange-deep` | Liens et libellés d'action sur fond clair (contraste AA) |
| `--color-peche` | `#FF9D5C` | `bg-peche` `text-peche` | Accents sur fond sombre |
| `--color-turquoise` | `#2EC4B6` | `bg-turquoise` `text-turquoise` | **Données** (points calendrier, places) |

Règles : jamais l'orange en simple décoration. Un CTA `bg-orange` utilise `text-ink` ; un petit lien
d'action sur fond clair utilise `text-orange-deep`. Sur fond sombre, l'accent est la pêche.
Opacités utiles : `border-ink/25`, `text-creme/60`, `bg-white/8`.

## 2. Typographie

| Rôle | Police | Classe | Réglages |
|---|---|---|---|
| Hero / titres | **Montserrat ExtraBold** | `.display` (+ `text-hero`) | uppercase, weight 800, `clamp(1.65rem,5vw,4rem)`, lh .90, tracking -.03em |
| Titre de section | **Montserrat ExtraBold** | `.display text-section` | weight 800, `clamp(1.9rem,4vw,3.25rem)`, lh .94, tracking -.025em |
| Titraille (sous-titres, noms de formation) | **Cabinet Grotesk** 700/800 | `font-grotesk font-extrabold` | — |
| Corps, UI | **General Sans** 400/500/600 | `font-sans` (défaut du `body`) | 1rem / 1.6 |

**Accent M2 « Signal »** — classe `.title-signal` : ajoute une barre-repère verticale (`border-left`) à gauche
du titre. C'est ainsi qu'on met un titre en valeur — **pas** en colorant un mot.

```tsx
<h2 className="display text-section title-signal">La sécurité<br />se prépare.</h2>
```

**Interdit** : `<h1>Former des <span className="text-orange">réflexes</span></h1>` (deux couleurs dans une phrase).

## 3. Formes & matières (classes de `global.css`)

| Classe | Effet |
|---|---|
| `.cut` | Coin supérieur droit coupé en biseau (20px) — signature « éclair ». Cartes, panneaux, images. |
| `.cut-sm` | Idem, biseau 12px — boutons, petites cartes. |
| `.grain` / `.grain-strong` | Grain film statique en overlay (`.grain-strong` = plus marqué, pour sections sombres). |
| `.aurora-solaire` | Aurora douce (orange/turquoise/violet floutés) en `::before`. Fonds clairs / hero. |
| `.aurora-dark` | Variante plus intense pour fonds sombres (CTA final). |
| `.shadow-soft` | Ombre douce — **rare** (le relief vient normalement des bordures 1px). |

Radius : **exception**. Seuls les points ronds (calendrier `rounded-full`, point des boutons) en ont.
Tout le reste est à angles francs ou en coin coupé.

## 4. Composants UI (`@/components/ui`)

```tsx
import { Button, Badge, Kicker, Card, GlassCard, SectionPanel,
         Marquee, Counter, LogoPep, Bolt, PulseLine } from '@/components/ui'
```

### Button
```ts
Button({ variant?: 'orange' | 'ink' | 'outline', children, href?, onClick?, className?, ariaLabel? })
```
Rectangle à coin coupé (`.cut-sm`). Hover H1 « point qui s'étire » (le point rond s'allonge en barre).
`href` → rend un `<a>` ; sinon `<button>`. `orange` = action principale, `ink` = secondaire, `outline` = tertiaire
(ajouter `text-creme` sur fond sombre).

### Badge
```ts
Badge({ tone?: 'ink' | 'violet' | 'turquoise', children })
```
Tag rectangle outline 1px, uppercase. `turquoise` pour les données (ex. « 4 places »).

### Kicker
```ts
Kicker({ children, dark? })
```
Repère d'entrée de section : éclair orange + texte espacé souligné d'un trait. `dark` sur fond sombre.

### Card / GlassCard  (même composant, deux noms)
```ts
GlassCard({ dark?, className?, children })   // alias : Card
```
Carte ivoire, bordure 1px, coin coupé. `dark` = version fond translucide clair pour poser sur un panneau sombre.

### SectionPanel
```ts
SectionPanel({ tone?: 'ink' | 'violet' | 'creme', className?, children })
```
Grand chapitre pleine largeur (angles droits). `ink` et `violet` intègrent le grain renforcé.
Le contenu interne se centre avec `mx-auto w-[min(100%-3rem,1400px)]`.

### Marquee
```ts
Marquee({ items: string[], reverse?, className? })
```
Bande défilante infinie (GSAP), éclairs entre les items. Décoratif (`aria-hidden`).

### Counter
```ts
Counter({ to: number, suffix?: string, className? })
```
Compteur animé au scroll (formaté FR). Se fige à la valeur finale si `prefers-reduced-motion`.

### LogoPep / Bolt / PulseLine
- `LogoPep({ compact? })` — logo texte « P⚡P Formations » (le SVG officiel `public/brand/pep-logo-long.svg`
  est un bitmap ; préférer ce composant vectoriel, ou l'image dans la nav).
- `Bolt({ className? })` — éclair. `PulseLine({ className? })` — onde « impulsion » (séparateur de chapitres).

## 5. Motion (`@/motion`)

### useReveal
```ts
const ref = useReveal<HTMLElement>({ delay?: number, y?: number })
```
Apparition « blur cinématique » : `opacity 0 + blur(14px) + scale 1.06` → net, au scroll (`top 80%`, une fois).
Placer `ref` sur l'élément à révéler. Neutralisé si `prefers-reduced-motion`.

### LenisProvider / prefersReducedMotion
```tsx
import { LenisProvider, prefersReducedMotion } from '@/motion/LenisProvider'
```
`LenisProvider` (déjà monté dans `App.tsx`) = scroll fluide synchronisé GSAP. `prefersReducedMotion()` = booléen
à tester avant toute animation GSAP manuelle.

## 6. Modèle de données (`@/data`)

```ts
// types.ts (état actuel — à enrichir pour les fiches, cf. docs/PROMPT-VSCODE.md §3.1)
type Theme = 'Incendie' | 'Secourisme' | 'Gestes & postures' | 'Habilitations'
type Modalite = 'Inter' | 'Intra'
type Public = 'B2B' | 'B2C'

interface Formation {
  id: string; slug: string; titre: string; theme: Theme
  accroche: string; duree: string            // duree toujours suffixée « (indicatif) »
  modalites: Modalite[]; publics: Public[]
  image: string; imageAlt: string            // /images/*.webp
}

interface Session {
  id: string; formationId: string
  date: string                               // ISO YYYY-MM-DD, généré relatif à aujourd'hui
  lieu: string; placesRestantes: number
}

export const formations: Formation[]   // formations.ts
export const sessions: Session[]       // sessions.ts (dates via helper inDays())
```

## 7. Images

- Sources libres : **Pexels** (`https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=1600`) ou Unsplash.
- **Optimiser** systématiquement via un script `tools/optimize-*.mjs` (voir les existants) : `sharp` → WebP q80,
  largeur max 1600, sortie `public/images/`. Cible < 200 Ko / image.
- Intégration : `<img src="/images/x.webp" alt="…descriptif…" loading="lazy" className="cut … object-cover" />`.
- **Vérifier chaque visuel** avant usage (thème sécurité/formation, pas de hors-sujet).

## 8. Patterns de mise en page

- Conteneur standard : `mx-auto w-[min(100%-3rem,1400px)]`.
- Section claire : `<section className="mx-auto w-[min(100%-3rem,1400px)] py-20">`.
- Chapitre sombre : `<SectionPanel tone="ink">` avec contenu centré à l'intérieur.
- Titre de section type : `<h2 className="display text-section title-signal">…</h2>`.
- Toujours penser mobile-first (grilles `sm:` `lg:` `xl:`, hero en `clamp`, tableaux admin `overflow-x-auto`).
