# PEP Formations — Design System « PEP Impulse » & Maquette Accueil (V0)

Date : 2026-07-14 · Statut : validé avec le client (mix variantes A/B)

## 1. Contexte

PEP Formations (organisme de formations sécurité au travail, B2B + B2C, France) veut un prototype
de site vitrine premium pour se projeter (cf. `PEP_FORMATIONS_Cahier_des_charges_V0.pdf`).
Références visuelles : Marrow, House of Honey, Salo, Estrela, Trionn, Sakazuki, etc. —
typographie éditoriale géante, serif italique en accent, grain film, gradients aurora,
nav pilule glass, cartes arrondies, motion raffinée.

## 2. Décisions validées

Sélection finale du client via l'explorateur interactif : **T3-B3-C1-A3-H1**.

| Sujet | Décision |
|---|---|
| Ambiance | **C1 Solaire** : clair crème dominant + aurora discrète, blocs sombres en réassurance (hybride) |
| Personnalité | Énergique maîtrisé — orange réservé à l'action |
| Hero accueil | « Solaire » : fond crème, aurora discrète (violet/orange/turquoise floutés) |
| Réassurance | Blocs **ink** pour chiffres/témoignages, **un bloc violet** pour la section Entreprises |
| Typographie | **T3 Tech-clean** : Cabinet Grotesk 700/800 (titres, impactants, mot-accent en orange) + General Sans (texte/UI). Pas de serif italique. |
| Blocs & matières | **B3 Glass** : cartes en verre dépoli (`backdrop-blur`, fond `rgba(255,255,255,.1)`, bordure `rgba(255,255,255,.2)`) posées sur des panneaux colorés/sombres ; sur fond crème, glass adapté (`rgba(255,255,255,.55)` + bordure fine sombre) |
| Grain film | Subtil mais présent partout, renforcé sur sections sombres — **statique** (pas d'animation du grain, coût GPU) |
| Apparitions | **A3 Blur cinématique** : opacité 0 → 1 + `blur(14px)` → 0 + scale 1.06 → 1, easing `cubic-bezier(.2,.7,.2,1)`, ~1s, déclenché au scroll (IntersectionObserver/ScrollTrigger) |
| Hover boutons | **H1 Point qui s'étire** : point rond qui s'élargit en barre au survol + léger translateY(-2px) |
| Motion global | Riche mais fluide : GSAP + ScrollTrigger + Lenis (reveals blur, parallaxe légère, marquee, compteurs) |
| Scope | Page `/design` (design system) + page d'accueil complète ; autres pages ensuite |

## 3. Tokens

### Couleurs
- `creme` `#F4EFE7` — fond principal
- `ivoire` `#FBF8F3` — cartes, surfaces
- `ink` `#171320` — sections réassurance, footer, texte
- `violet` `#5B2E91` — identité (logo), bloc Entreprises, badges
- `violet-deep` `#3D1D66` — dégradés, hover violet
- `orange` `#EC520B` — CTA et action uniquement
- `peche` `#FF9D5C` — accents éditoriaux sur fonds sombres
- `turquoise` `#2EC4B6` — données (calendrier, badges info)
- Aurora : radial-gradients flous (blur 40px+) violet/orange/turquoise, opacité ≤ .55 sur crème

### Typographie (Fontshare, auto-hébergées dans `public/fonts`)
- Display : **Cabinet Grotesk** 700/800 — titres, `letter-spacing:-0.01em`, `line-height:1.02` ;
  hero et titres de section majeurs en capitales, mot-accent coloré (orange sur clair, pêche sur sombre)
- Texte : **General Sans** 400/500/600 — corps, UI, boutons
- Échelle : hero `clamp(3rem, 7vw, 6.2rem)` ; ratio ~1.25 ; corps 1rem/1.6

### Formes & matières
- Radius : boutons pill (999px), cartes 24px, sections/panneaux 28–36px
- Nav : pilule flottante `backdrop-blur(16px)`, fond `rgba(255,255,255,.65)`, bordure 1px
- Grain : overlay SVG `feTurbulence` statique, `mix-blend-mode:overlay`, opacité .5 (clair) / .75 (sombre)
- Bordures fines `rgba(23,19,32,.09)` ; ombres douces `0 20px 60px rgba(23,19,32,.06)`
- Signatures : point orange accompagnant liens/CTA ; calendrier à points turquoise (densité de sessions)

### Composants de base (page /design)
Boutons (orange plein, ink plein, outline), badges (violet, turquoise), kicker pill,
carte formation (badges + titre + durée + lien), mini-calendrier à points, bloc stat
(compteur Cabinet Grotesk 3rem), panneau ink, panneau violet, nav pilule, footer ink.
Cartes glass (B3) sur les panneaux colorés ; variante glass claire sur fond crème.

## 4. Page d'accueil (structure)

1. **Nav pilule glass** flottante (logo PEP éclair, Formations, Sessions, Entreprises, CTA Devis orange)
2. **Hero Solaire** : kicker, titre géant Cabinet Grotesk avec mot-accent orange, sous-titre, 2 CTA, aurora + grain
3. **Bandeau marquee** : thématiques/certifications défilantes
4. **Formations phares** : 3–4 cartes ivoire (données mock sécurité au travail)
5. **Bloc ink — réassurance** : chiffres animés (stagiaires, satisfaction, délai réponse 24-48h)
6. **Bloc violet — Entreprises (B2B)** : intra/inter, devis, livrables, CTA
7. **Teaser Sessions** : mini-calendrier mois à points turquoise + liste dates
8. **Témoignage** (citation, style éditorial)
9. **CTA final** : fond ink + aurora, « Votre prochaine session commence ici » + bouton orange
10. **Footer ink** : adresse 61 Rue de Lyon 75012 Paris, tél 06 52 83 18 77,
    contact@pepformation.com, SIRET 992 057 174 00011, liens

Garde-fous éditoriaux (CDC) : aucune promesse absolue, durées « indicatives », ton clair sans blabla.

## 5. Stack technique

- **Vite + React 18 + TypeScript + Tailwind CSS v4** (tokens en `@theme`)
- **GSAP (+ ScrollTrigger) + Lenis** pour le motion ; respect `prefers-reduced-motion`
- Routing : React Router (`/` accueil, `/design` design system ; structure prête pour /catalogue, /sessions…)
- Données mock TS (`src/data/formations.ts`, `sessions.ts`)
- Accessibilité pragmatique AA : focus visible, labels, contrastes, navigation clavier
- Emplacement : `F:\PojetDev\ProjetPepFormation\Resources\New-pep-formations---prototype-v0`

## 6. Hors scope (cette itération)

Pages Catalogue/Fiche/Sessions/Contact complètes (itérations suivantes), CMS, envoi réel
de formulaires, EN, SEO avancé, analytics.

## 7. Critères d'acceptation

- `/design` montre tous les tokens et composants de base, fidèle à la planche mixée
- `/` accueil complète avec les 10 sections, responsive mobile-first
- Grain, aurora, glass et motion présents sans jank (60fps, grain statique)
- Build Vite OK, lint OK, navigable au clavier
