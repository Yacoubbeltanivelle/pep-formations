# PEP Formations Prototype V0 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construire le prototype PEP Formations : design system « PEP Impulse » (sélection T3-B3-C1-A3-H1) exposé sur `/design`, puis page d'accueil complète animée.

**Architecture:** SPA Vite + React + TypeScript, styles Tailwind CSS v4 (tokens via `@theme`), motion GSAP/ScrollTrigger + Lenis encapsulés dans des hooks/composants réutilisables. Composants UI atomiques (`src/components/ui`), sections d'accueil (`src/components/home`), données mock TS.

**Tech Stack:** Vite 6, React 18, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), GSAP + ScrollTrigger, Lenis, React Router 7. Polices Fontshare auto-hébergées : Cabinet Grotesk (700/800), General Sans (400/500/600).

**Spec:** `docs/superpowers/specs/2026-07-14-pep-design-system-design.md`

## Global Constraints

- **⚠️ C'EST UNE MAQUETTE** (rappel client 15/07/2026) : démo visuelle navigable uniquement. Données mock en dur, formulaires simulés (aucun envoi réel), pas de backend/CMS/analytics, contenu représentatif et non exhaustif. Ne jamais ajouter d'infrastructure de production.

- Sélection design validée : **T3** (Cabinet Grotesk + General Sans, mot-accent orange) · **B3** (glass) · **C1** (crème solaire) · **A3** (reveal blur cinématique) · **H1** (bouton point qui s'étire).
- Couleurs exactes : creme `#F4EFE7`, ivoire `#FBF8F3`, ink `#171320`, violet `#5B2E91`, violet-deep `#3D1D66`, orange `#EC520B`, peche `#FF9D5C`, turquoise `#2EC4B6`.
- Orange réservé à l'action (CTA, hover, mot-accent). Turquoise = données/calendrier.
- Grain film **statique** (pas d'animation du grain), opacité .4–.5 clair / .7 sombre, `mix-blend-mode:overlay`.
- Respect `prefers-reduced-motion` : tous les reveals/parallaxes désactivés proprement.
- Garde-fous éditoriaux : aucune promesse absolue ; durées « indicatives ».
- Coordonnées à afficher (footer) : 61 Rue de Lyon 75012 Paris · 06 52 83 18 77 · contact@pepformation.com · SIRET 992 057 174 00011.
- Pas de commit git tant que l'utilisateur ne le demande pas (dossier non versionné).
- Vérification de chaque tâche : `npm run build` OK + contrôle visuel via serveur dev dans le navigateur.

---

### Task 1: Scaffold projet + polices

**Files:**
- Create: projet Vite dans la racine `New-pep-formations---prototype-v0/` (package.json, vite.config.ts, tsconfig, index.html, src/…)
- Create: `public/fonts/*.woff2` (CabinetGrotesk-Bold/Extrabold, GeneralSans-Regular/Medium/Semibold)
- Create: `src/styles/fonts.css` (@font-face)

**Interfaces:**
- Produces: app démarrable `npm run dev`, alias `@` → `src`, familles CSS `"Cabinet Grotesk"` et `"General Sans"` disponibles.

- [ ] **Step 1:** `npm create vite@latest . -- --template react-ts` (dans le dossier prototype), puis `npm i gsap lenis react-router-dom` et `npm i -D tailwindcss @tailwindcss/vite`.
- [ ] **Step 2:** Configurer `vite.config.ts` avec `@tailwindcss/vite` et alias `@`.
- [ ] **Step 3:** Télécharger les woff2 depuis Fontshare (zip API `https://api.fontshare.com/v2/fonts/download/cabinet-grotesk`, `general-sans`) vers `public/fonts`, écrire `fonts.css` avec `font-display:swap`.
- [ ] **Step 4:** Vérifier `npm run dev` : page Vite par défaut rendue avec les polices testables.

### Task 2: Tokens & styles globaux (design system CSS)

**Files:**
- Create: `src/styles/global.css` — `@import "tailwindcss"` + `@theme` + utilitaires custom
- Modify: `src/main.tsx` (import styles)

**Interfaces:**
- Produces: classes utilitaires `bg-creme`, `text-ink`, `font-display`, `font-sans`, et utilitaires custom `.grain`, `.grain-strong`, `.aurora-solaire`, `.glass`, `.glass-dark`, `.text-accent` (orange), échelle typo `text-hero` = `clamp(3rem,7vw,6.2rem)`.

- [ ] **Step 1:** Écrire `@theme` :

```css
@import "tailwindcss";
@theme {
  --color-creme:#F4EFE7; --color-ivoire:#FBF8F3; --color-ink:#171320;
  --color-violet:#5B2E91; --color-violet-deep:#3D1D66;
  --color-orange:#EC520B; --color-peche:#FF9D5C; --color-turquoise:#2EC4B6;
  --font-display:"Cabinet Grotesk",sans-serif;
  --font-sans:"General Sans",sans-serif;
  --radius-card:24px; --radius-panel:32px;
  --text-hero:clamp(3rem,7vw,6.2rem);
}
```

- [ ] **Step 2:** Utilitaires custom : `.grain::after` (SVG feTurbulence data-URI statique, overlay), `.aurora-solaire` (3 radial-gradients violet/orange/turquoise, blur 40px, opacité .55), `.glass` (`background:rgba(255,255,255,.55); backdrop-filter:blur(16px); border:1px solid rgba(23,19,32,.08)`), `.glass-dark` (`background:rgba(255,255,255,.10); backdrop-filter:blur(14px); border:1px solid rgba(255,255,255,.18)`), focus visible global orange.
- [ ] **Step 3:** Vérification visuelle sur une page temporaire : swatches + grain + aurora + glass rendus.

### Task 3: Primitives UI

**Files:**
- Create: `src/components/ui/Button.tsx`, `Badge.tsx`, `Kicker.tsx`, `GlassCard.tsx`, `SectionPanel.tsx`, `index.ts`

**Interfaces:**
- Produces:
  - `Button({variant:'orange'|'ink'|'outline'|'glass', children, href?, onClick?})` — pill, point H1 qui s'étire au hover (span `.dot`, width 9px→26px).
  - `Badge({tone:'violet'|'turquoise'|'orange', children})`
  - `Kicker({children})` — pilule glass petite, uppercase, tracking large.
  - `GlassCard({dark?:boolean, className?, children})` — `.glass` ou `.glass-dark`, radius-card.
  - `SectionPanel({tone:'ink'|'violet'|'creme', className?, children})` — panneau radius-panel, grain renforcé si sombre.

- [ ] **Step 1:** Implémenter les 5 composants avec les styles exacts (H1 : `.dot{transition:width .35s cubic-bezier(.2,.7,.2,1)}`, hover `translateY(-2px)`).
- [ ] **Step 2:** Vérifier visuellement chaque variante sur la page temporaire ; `npm run build` OK.

### Task 4: Motion (Lenis + reveal A3 + marquee + compteur)

**Files:**
- Create: `src/motion/LenisProvider.tsx`, `src/motion/useReveal.ts`, `src/components/ui/Marquee.tsx`, `src/components/ui/Counter.tsx`

**Interfaces:**
- Produces:
  - `LenisProvider({children})` — lenis + gsap ticker sync, désactivé si reduced-motion.
  - `useReveal<T extends HTMLElement>(options?:{delay?:number, y?:number})` → `ref` ; anime A3 : `from {opacity:0, filter:'blur(14px)', scale:1.06}` → `to {opacity:1, filter:'blur(0px)', scale:1, duration:1, ease:'power3.out'}` via ScrollTrigger `start:'top 80%'`, `once:true`.
  - `Marquee({items:string[], reverse?:boolean})` — bande défilante en boucle GSAP.
  - `Counter({to:number, suffix?:string})` — compteur animé au scroll (gsap `snap:1`).

- [ ] **Step 1:** Implémenter LenisProvider (raf via `gsap.ticker`, `gsap.registerPlugin(ScrollTrigger)`).
- [ ] **Step 2:** Implémenter useReveal avec garde `matchMedia('(prefers-reduced-motion: reduce)')` → état final direct.
- [ ] **Step 3:** Marquee + Counter ; vérifier 60fps visuellement, build OK.

### Task 5: Données mock

**Files:**
- Create: `src/data/formations.ts`, `src/data/sessions.ts`, `src/data/types.ts`

**Interfaces:**
- Produces: `Formation {id, slug, titre, theme:'Incendie'|'Secourisme'|'Gestes & postures'|'Habilitations', accroche, duree, modalites:('Inter'|'Intra')[], publics:('B2B'|'B2C')[]}` ; `Session {id, formationId, date:string(ISO), lieu, placesRestantes}` ; exports `formations:Formation[]` (6 formations sécurité réalistes : EPI incendie, SST initial, SST MAC, gestes & postures, habilitation électrique H0B0, évacuation guide-file) et `sessions:Session[]` (~15 sessions sur 2 mois, dates relatives à aujourd'hui).

- [ ] **Step 1:** Écrire types + données (durées « 7h — indicatif », accroches sans promesse absolue).
- [ ] **Step 2:** `npm run build` OK (typage strict).

### Task 6: Page /design (vitrine du design system)

**Files:**
- Create: `src/pages/DesignSystem.tsx`
- Create: `src/App.tsx` routes (`/` provisoire, `/design`)

**Interfaces:**
- Consumes: primitives Task 3, motion Task 4, tokens Task 2.
- Produces: page complète sections : Couleurs (swatches), Typographie (échelle hero→body, mot-accent orange), Boutons (4 variantes + hover H1), Badges/Kicker, Cartes glass (sur panneau violet, ink, et fond crème), Panneaux, Marquee, Counter, démo reveal A3 rejouable, mini-calendrier à points statique (aperçu).

- [ ] **Step 1:** Construire la page avec toutes les sections listées, navigation ancre simple.
- [ ] **Step 2:** Contrôle visuel complet dans le navigateur (fidélité aux choix T3-B3-C1-A3-H1) ; build OK.

### Task 7: Page d'accueil (10 sections)

**Files:**
- Create: `src/components/home/Nav.tsx`, `Hero.tsx`, `MarqueeBand.tsx`, `FormationsPhares.tsx`, `StatsInk.tsx`, `EntreprisesViolet.tsx`, `SessionsTeaser.tsx` (mini-calendrier mois à points turquoise + liste), `Temoignage.tsx`, `CtaFinal.tsx`, `Footer.tsx`
- Create: `src/pages/Home.tsx` (assemblage)
- Modify: `src/App.tsx` (route `/`)

**Interfaces:**
- Consumes: data Task 5, primitives Task 3, motion Task 4.
- Produces: accueil conforme spec §4 — Nav pilule glass fixe (logo PEP éclair SVG depuis `Resources/Logos/logo-petit.svg` copié dans `src/assets`, liens Formations/Sessions/Entreprises, CTA Devis orange) ; Hero Solaire (kicker « Organisme de formation — Sécurité au travail », H1 « FORMEZ VOS ÉQUIPES, SANS FRICTION. » avec « SANS FRICTION » en orange, sous-titre, CTA « Explorer le catalogue » orange + « Voir les sessions » outline, aurora + grain) ; marquee thématiques ; 4 cartes formations phares ; bloc ink stats (1250+ stagiaires, 98% satisfaction, 24-48h réponse — Counter) ; bloc violet Entreprises (intra/inter, livrables, CTA devis, cartes glass-dark) ; teaser sessions avec mini-calendrier mois courant (points turquoise = densité, jour sélectionnable → liste des sessions du jour) ; témoignage éditorial ; CTA final ink+aurora « Votre prochaine session commence ici » ; footer ink avec coordonnées obligatoires.

- [ ] **Step 1:** Nav + Hero + Marquee ; contrôle visuel.
- [ ] **Step 2:** FormationsPhares + StatsInk + EntreprisesViolet ; contrôle visuel.
- [ ] **Step 3:** SessionsTeaser (état React : mois courant, jour sélectionné) + Temoignage + CtaFinal + Footer ; contrôle visuel.
- [ ] **Step 4:** Reveals A3 appliqués à chaque section ; build OK.

### Task 7bis — Révision de direction (feedback utilisateur en cours d'exécution)

La direction a évolué après le checkpoint /design : **TA-FA-Mx** remplace T3-B3-C1 partiellement.
- Typo display : **Tanker** (au lieu de Cabinet Grotesk pour les titres) ; Cabinet Grotesk conservé en titraille secondaire, General Sans en texte.
- **Titres monochromes** : plus jamais deux couleurs dans une phrase ; l'accent vient de la composition (traitement Mx à choisir : M1 Découpe / M2 Signal / M3 Échelle / M4 Impulsion).
- **Formes** : angles francs (FA sharp editorial), coin biseauté signature, radius = exception (données actives, gestes interactifs).
- À faire une fois Mx choisi : mettre à jour tokens + primitives + page /design, puis reprendre Task 7.

### Task 8: Polish, responsive & accessibilité

**Files:**
- Modify: tous composants au besoin

- [ ] **Step 1:** Passe responsive mobile-first (nav mobile simplifiée, hero clamp, grilles 1 colonne).
- [ ] **Step 2:** A11y : labels, `aria-label` boutons icône, focus visible, contrastes (orange sur crème pour texte ≥ 18px seulement), navigation clavier calendrier.
- [ ] **Step 3:** `prefers-reduced-motion` vérifié ; perfs (pas de layout thrash, grain statique).
- [ ] **Step 4:** `npm run build` final OK + tour complet visuel des 2 pages.

---

## Phases suivantes (V0 complète — validées avec le client le 15/07/2026)

Chaque phase fera l'objet d'un plan détaillé au moment de la démarrer, avec validation utilisateur entre les sous-étapes.

### Phase 3 — Catalogue (`/formations`)
Cartes de formations (langage FA), filtres combinables (thématique, public, durée max), état vide, responsive, navigation clavier.

### Phase 4 — Fiche formation (`/formations/:slug`)
Sections standard : objectifs, prérequis, modalités, livrables, note de conformité (garde-fous éditoriaux), sessions à venir de cette formation, CTA « Demander un devis » (B2B) / « Pré-réserver » (B2C).

### Phase 5 — Sessions (`/sessions`)
Calendrier mensuel à points (densité), navigation entre mois, sélection d'une date, liste des sessions du jour, lien vers pré-réservation préremplie.

### Phase 6 — Contact/Devis (`/contact`)
Toggle B2B/B2C, validation email/téléphone, préremplissage formation/date via query params, message de confirmation, minimisation des données + mention consentement.

### Phase 7 — Finalisation V0
Routing `/fr` complet + structure `/en` en stub, SEO basique (title/description/OG par page), passe accessibilité AA pragmatique, responsive final, vérification build + parcours B2B et B2C de bout en bout (critères d'acceptation §11 du CDC).
