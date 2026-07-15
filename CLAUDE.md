# PEP Formations — Maquette (contexte projet)

> Ce fichier est chargé automatiquement par Claude Code. Il fait foi pour toute contribution au projet.
> Références détaillées : [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md) ·
> feuille de route [`docs/PROMPT-VSCODE.md`](docs/PROMPT-VSCODE.md) ·
> specs [`docs/superpowers/specs/`](docs/superpowers/specs/) · plan [`docs/superpowers/plans/`](docs/superpowers/plans/).

## Ce qu'est ce projet

Site vitrine de **PEP Formations et Conseils** — organisme de formation **sécurité au travail** (B2B + B2C, France).
**C'est une MAQUETTE de démonstration navigable**, PAS un site de production.

### Règle d'or : ça reste une maquette
- Données factices en dur (`src/data/`), **aucun backend, CMS, base de données ni analytics**.
- Formulaires **simulés** : validation front + écran de confirmation, **jamais d'envoi réel**.
- Espace admin **fictif** : aucune vraie authentification, les modifications ne persistent pas (toast « simulé »).
- Marquer « démo / illustratif / maquette » là où un visiteur pourrait croire à une vraie donnée.

## Stack

Vite 6 · React 18 · TypeScript (strict) · Tailwind CSS v4 (`@tailwindcss/vite`, tokens `@theme`) ·
GSAP + ScrollTrigger · Lenis · React Router 7 · `sharp` (optimisation images).
Alias `@` → `src`. Polices auto-hébergées (`public/fonts/`).

Commandes : `npm run dev` · `npm run build` (doit toujours passer, TS strict) · `npm run preview`.

## Direction artistique validée : « TA-FA-M2 » (NE PAS changer sans accord)

- **TA** — titres en **Montserrat ExtraBold** (`.display`, uppercase, **monochrome**), choisie pour rappeler le lettrage du logo. **Jamais deux couleurs dans une phrase.**
- **M2 « Signal »** — accent des titres via la classe `.title-signal` (barre-repère verticale à gauche).
- **FA « sharp editorial »** — angles francs, **le radius est une exception** (uniquement points de calendrier
  et point des boutons). Signature = **coin coupé** (`.cut` / `.cut-sm`). Relief par bordures 1px, pas d'ombres.
- **C1 « solaire »** — fond crème + grain film statique + aurora douce.
- **Orange = ACTION uniquement** : `bg-orange` + `text-ink` pour les CTA ; `text-orange-deep` pour les
  petits liens sur fond clair (contraste AA). **Turquoise = données** (calendrier, places).

Détails complets, tokens et exemples : [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md).

## Structure du code

```
src/
  main.tsx            # entrée : BrowserRouter + imports styles
  App.tsx             # routes (LenisProvider en racine)
  styles/
    global.css        # @theme (tokens) + classes utilitaires (.display .title-signal .cut .grain .aurora-*)
    fonts.css         # @font-face (Montserrat, Cabinet Grotesk, General Sans)
    direction-tafa.css# styles de la planche /direction (isolés)
  components/
    ui/               # primitives réutilisables — TOUJOURS réutiliser (voir DESIGN-SYSTEM.md)
    home/             # sections de la page d'accueil
  motion/
    LenisProvider.tsx # scroll fluide + export prefersReducedMotion()
    useReveal.ts      # hook d'apparition « blur cinématique » au scroll
  data/               # mocks : types.ts, formations.ts, sessions.ts (+ à venir : temoignages, formateurs, leads)
  pages/              # Home, DesignSystem, DirectionTAFA (+ à venir)
public/
  fonts/  images/(WebP)  brand/(logo SVG)  favicon.svg
tools/
  optimize-*.mjs      # scripts sharp : redimensionne + convertit en WebP vers public/images/
```

## Conventions

- **Réutiliser** les composants de `@/components/ui` et les tokens ; ne pas réinventer le design system.
- Titres = `.display` (+ `.title-signal` pour l'accent). Titraille = `font-grotesk`. Corps = `font-sans` (défaut).
- Cartes/boutons/images = `.cut` ou `.cut-sm` + `border border-ink/25`. Pas de `rounded-*` (sauf points ronds).
- Animations via `useReveal` / composants motion ; **toujours** gérer `prefers-reduced-motion`.
- Images : passer par un script `tools/optimize-*.mjs` (WebP, < 200 Ko), `alt` descriptif, `loading="lazy"`
  (sauf hero). **Vérifier visuellement** chaque photo avant intégration (sources libres : Pexels/Unsplash).
- Contenu : ton clair, aucune promesse absolue, durées « (indicatif) » (garde-fous réglementaires du secteur).
- Accessibilité AA : landmarks, `aria-label`, focus visible, navigation clavier, contrastes.
- Largeur de contenu standard : `w-[min(100%-3rem,1400px)] mx-auto`.

## Coordonnées officielles (footer / contact)

61 Rue de Lyon, 75012 Paris · 06 52 83 18 77 · contact@pepformation.com · SIRET 992 057 174 00011.

## Déploiement (GitHub Pages)

Le dépôt n'est pas encore initialisé. Pour Pages : **`HashRouter`** (recommandé) ou `404.html` de redirection ;
`base: '/<repo>/'` dans `vite.config.ts` ; déploiement via **GitHub Actions**. Ne committer/déployer qu'après validation.

## Méthode de travail

Étape par étape, avec `npm run build` + revue visuelle et validation **avant** de passer à la page suivante.
Ne pas casser l'existant. Rester dans l'esprit maquette.
