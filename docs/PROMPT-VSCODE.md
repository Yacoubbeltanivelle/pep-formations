# Prompt à coller dans Claude Code (extension VSCode)

> Copie-colle tout le bloc ci-dessous dans l'extension Claude Code, en ayant ouvert le dossier
> `New-pep-formations---prototype-v0` comme workspace.

---

## À LIRE EN PREMIER

Ce workspace contient déjà toute sa documentation — **lis-la avant de coder** :
- `CLAUDE.md` (racine) — contexte, règles d'or, structure, conventions. **Chargé automatiquement.**
- `docs/DESIGN-SYSTEM.md` — tokens exacts, classes utilitaires, API de chaque composant, modèle de données.
- `docs/superpowers/specs/` et `docs/superpowers/plans/` — specs et plan d'origine.

Le brief ci-dessous complète ces fichiers (il ne les remplace pas).

---

## MISSION

Tu reprends une **maquette de site vitrine déjà commencée** pour **PEP Formations et Conseils**
(organisme de formation sécurité au travail, B2B + B2C, France). C'est une **MAQUETTE de démonstration
navigable** : données factices en dur, formulaires simulés (aucun envoi réel), **pas de backend, pas de CMS,
pas d'analytics**. Ne jamais ajouter d'infrastructure de production.

Ton objectif : **compléter la maquette pour qu'elle soit réaliste et interactive de bout en bout**, avec
toutes les pages publiques, une page 404, **beaucoup plus d'images**, et un **espace admin fictif** (gestion
du site simulée). À la fin : **commit + push + déploiement sur GitHub Pages**.

Travaille **étape par étape**, en lançant `npm run build` après chaque page et en me montrant le résultat
(screenshots) pour validation avant de continuer. Ne casse pas l'existant.

---

## 1. ÉTAT ACTUEL DU PROJET (déjà fait — ne pas refaire)

**Stack** : Vite 6 + React 18 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`, tokens via `@theme`)
+ GSAP/ScrollTrigger + Lenis + React Router 7. Polices auto-hébergées. `sharp` pour optimiser les images.

**Pages existantes** :
- `/` → `src/pages/Home.tsx` (10 sections, validée) — Nav, Hero, Marquee, FormationsPhares, StatsInk,
  EntreprisesViolet, SessionsTeaser (calendrier interactif), Temoignage, CtaFinal, Footer.
- `/design` → `src/pages/DesignSystem.tsx` (vitrine du design system).
- `/direction` → `src/pages/DirectionTAFA.tsx` (planche de choix typo — peut rester ou être retirée du menu).
- `*` → page « en construction » temporaire dans `App.tsx` (à REMPLACER par les vraies pages + une vraie 404).

**Composants UI réutilisables** (`src/components/ui/`, importer depuis `@/components/ui`) — **utilise-les partout** :
- `Button({ variant:'orange'|'ink'|'outline', children, href?, onClick?, className?, ariaLabel? })`
  — rectangle à coin coupé, hover « point qui s'étire ». `href` rend un `<a>`, sinon `<button>`.
- `Badge({ tone:'ink'|'violet'|'turquoise', children })` — tag rectangle outline 1px uppercase.
- `Kicker({ children, dark? })` — repère de section : éclair orange + texte espacé souligné.
- `Card` / `GlassCard({ dark?, className?, children })` — carte ivoire bordure 1px coin coupé (`dark` = sur fond sombre).
- `SectionPanel({ tone:'ink'|'violet'|'creme', className?, children })` — grand chapitre pleine largeur.
- `Marquee({ items:string[], reverse?, className? })` — bande défilante GSAP.
- `Counter({ to:number, suffix?, className? })` — compteur animé au scroll.
- `LogoPep`, `Bolt`, `PulseLine` — logo/éclair/onde SVG.

**Motion** (`src/motion/`) :
- `useReveal<T>({ delay?, y? })` → `ref` : animation d'apparition « blur cinématique » (flou→net + léger zoom) au scroll.
- `LenisProvider` : scroll fluide (déjà monté à la racine dans `App.tsx`). Respecte `prefers-reduced-motion`.

**Données mock** (`src/data/`) :
- `types.ts` : `Formation { id, slug, titre, theme:'Incendie'|'Secourisme'|'Gestes & postures'|'Habilitations',
  accroche, duree, modalites:('Inter'|'Intra')[], publics:('B2B'|'B2C')[], image, imageAlt }`
  et `Session { id, formationId, date(ISO), lieu, placesRestantes }`.
- `formations.ts` : 6 formations (avec image chacune). `sessions.ts` : 15 sessions (dates relatives à aujourd'hui).

**Images** (`public/images/`, WebP) : formation-extincteur, formation-sst, salle-formation,
manutention-entrepot, habilitation-electrique, portrait-securite, portrait-stagiaire.

---

## 2. RÈGLES DE DESIGN — NON NÉGOCIABLES (direction validée « TA-FA-M2 »)

Respecte scrupuleusement le design system existant (tokens dans `src/styles/global.css`) :

**Couleurs** : creme `#F4EFE7` (fond), ivoire `#FFFDF8` (surfaces), ink `#171320` (chapitres sombres/texte),
violet `#5B2E91` + violet-deep `#3D1D66` (identité, B2B), **orange `#EC520B` = ACTION UNIQUEMENT**
(CTA, hover, liens d'action), peche `#FF9D5C` (accents sur sombre), turquoise `#2EC4B6` (données/calendrier).

**Typographie** :
- Titres = **Montserrat ExtraBold**, classe `.display` (uppercase, monochrome), proche du lettrage du logo. **JAMAIS deux couleurs dans une même phrase.**
- Accent M2 « Signal » = classe `.title-signal` (barre-repère verticale à gauche du titre).
- Titraille secondaire = **Cabinet Grotesk** extrabold (`font-grotesk`).
- Corps = **General Sans** (`font-sans`). Échelles : `text-hero`, `text-section`.

**Formes (FA « sharp editorial »)** :
- Angles francs. **Le radius est une EXCEPTION** — réservé aux points du calendrier et au point des boutons.
- Signature = **coin coupé** : classes `.cut` (grand) et `.cut-sm` (petit) sur cartes/boutons/images.
- Relief par **bordures fines 1px** (`border-ink/25`), pas par ombres (sauf `.shadow-soft` rare).

**Matières** : grain film statique (`.grain` / `.grain-strong`), aurora douce (`.aurora-solaire`, `.aurora-dark`).

**Motion** : reveals au scroll via `useReveal`, marquees, compteurs. Fluide, 60fps, jamais gadget.
Toujours prévoir le fallback `prefers-reduced-motion`.

**Garde-fous éditoriaux** (obligation légale du secteur) : aucune promesse absolue, durées « (indicatif) »,
toute donnée chiffrée marquée « illustratif / maquette ». Ton clair, sans blabla.

---

## 3. TRAVAIL À RÉALISER

### 3.1 — Enrichir les données mock (faire EN PREMIER)
- Passer à **10-12 formations** (ajouter ex. : Travail en hauteur, Port du harnais, EPI, Risque chimique,
  Manipulation extincteurs avancé, Recyclage habilitation électrique, AIPR, Document unique/DUERP).
- Étendre `sessions.ts` à **~40 sessions** réparties sur 3 mois glissants.
- Enrichir le type `Formation` avec les champs nécessaires aux fiches (voir 3.3) :
  `objectifs:string[]`, `prerequis:string`, `public:string`, `programme:{titre,points:string[]}[]`,
  `modalitesPedagogiques:string`, `evaluation:string`, `livrables:string[]`, `tarifIndicatif:string`,
  `accessibilitePSH:string` (mention handicap Qualiopi), `prix?` optionnel.
- Créer `src/data/temoignages.ts` (6-8 témoignages), `src/data/formateurs.ts` (3-4 formateurs fictifs
  avec photo, bio, spécialités), et `src/data/leads.ts` (8-10 fausses demandes de devis pour l'admin).

### 3.2 — Catalogue `/formations`
- Grille de toutes les cartes formation (composant carte déjà existant dans `FormationsPhares`, à factoriser
  dans `src/components/ui/FormationCard.tsx`).
- **Filtres combinables** (état React, pas de rechargement) : par **thématique**, par **public** (B2B/B2C),
  par **modalité** (Inter/Intra). Compteur de résultats + bouton « réinitialiser » + état vide soigné.
- Barre de recherche texte simple (filtre sur le titre). Responsive, navigation clavier, focus visible.

### 3.3 — Fiche formation `/formations/:slug`
- Récupère la formation via le slug (route param). Si introuvable → 404.
- Structure : hero (image + titre + badges + durée + CTA devis/pré-réserver), objectifs, prérequis, public,
  **programme détaillé** (accordéon ou liste), modalités pédagogiques, évaluation, **livrables**,
  mention conformité + accessibilité PSH, tarif indicatif.
- **Sessions à venir de CETTE formation** (filtrer `sessions` par `formationId`) avec lien pré-réservation.
- Bloc « formations proches » (même thématique). Fil d'ariane.

### 3.4 — Sessions `/sessions`
- **Calendrier mensuel à points** plein format (réutiliser la logique de `SessionsTeaser`).
- **Navigation entre mois** (précédent/suivant), sélection d'un jour → liste des sessions du jour.
- Vue liste alternative (toutes les sessions à venir triées par date) avec filtres thématique/lieu.
- Lien vers pré-réservation **préremplie** (query params `?formation=slug&date=iso`).

### 3.5 — Contact / Devis `/contact`
- **Toggle B2B / B2C** qui adapte les champs affichés (entreprise/SIRET pour B2B ; particulier pour B2C).
- Champs : nom, email, téléphone, formation souhaitée (select prérempli via query param), message, consentement RGPD.
- **Validation front** (email, téléphone, champs requis, case consentement) + **message de confirmation simulé**
  (aucun envoi réel — afficher un écran de succès « Demande enregistrée (maquette) »).
- Préremplissage depuis les query params venant des fiches/sessions.
- Coordonnées + carte statique (image ou bloc adresse) : 61 Rue de Lyon, 75012 Paris · 06 52 83 18 77 · contact@pepformation.com.

### 3.6 — Pages secondaires
- **`/entreprises`** : landing B2B dédiée (intra/inter, processus en 4 étapes, secteurs, logos clients fictifs, CTA devis).
- **`/a-propos`** : mission, valeurs, **formateurs** (`formateurs.ts` avec photos), certifications/Qualiopi (mention fictive),
  chiffres illustratifs.
- **`/mentions-legales`** et **`/confidentialite`** : pages texte simples (contenu type, marqué « maquette »).
- **404** : page dédiée soignée (pas la page « en construction » générique) — Montserrat ExtraBold + barre-repère,
  illustration/onde, liens de retour. Route `*` dans `App.tsx`.

### 3.7 — Espace admin FICTIF `/admin` (100 % simulé, aucune vraie auth)
Sous-arbre de routes avec un **layout admin distinct** (sidebar sombre, sans le grain public), mais **cohérent**
avec le design system (Montserrat ExtraBold, coin coupé, orange = action). Données lues depuis les mocks + état local React
(les modifications ne persistent pas — afficher un toast « Modification simulée (maquette) »).

- **`/admin/login`** : écran de connexion factice (n'importe quel identifiant fonctionne, ou bouton « Entrer en démo »).
  **NE PAS** créer de vrai système d'authentification ni stocker de mot de passe.
- **`/admin`** (dashboard) : KPIs (nb formations, sessions à venir, demandes en attente, taux de remplissage),
  mini-graphiques simples (barres CSS/SVG, pas de lib lourde), dernières demandes de devis.
- **`/admin/formations`** : tableau des formations (recherche, tri), boutons éditer/désactiver (simulés),
  formulaire d'édition (pré-rempli, « enregistrer » → toast simulé).
- **`/admin/sessions`** : tableau + mini-calendrier, bouton « ajouter une session » (formulaire simulé).
- **`/admin/demandes`** : boîte de réception des leads (`leads.ts`), statut (nouveau/traité), panneau détail.
- **`/admin/parametres`** : réglages fictifs (coordonnées, réseaux, textes) en lecture/édition simulée.
- Bandeau permanent « ESPACE DÉMO — données fictives, rien n'est enregistré ».

### 3.8 — Images (beaucoup plus, thématisées, réalistes)
- Sources **libres de droits** : **Pexels** / **Unsplash** (licence libre, pas d'attribution requise).
  Thèmes : formation extincteur/feu réel, secourisme mannequin/défibrillateur, salle de formation adultes,
  formateur, travail en hauteur/harnais, armoire électrique, chantier/EPI, entrepôt, réunion entreprise,
  portraits formateurs, poignée de main/devis, bureaux.
- Télécharger via l'URL CDN Pexels : `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=1600`.
- **Toujours optimiser** avant intégration : ajouter les entrées dans un script du type `tools/optimize-pexels.mjs`
  (sharp → WebP q80, largeur max 1600) et sortir dans `public/images/`. Cible : **chaque image < 200 Ko**.
- Chaque `<img>` doit avoir un `alt` descriptif et `loading="lazy"` (sauf le hero). Aspect ratios cohérents,
  toujours en `.cut` avec bordure.
- **VÉRIFIE visuellement chaque photo** (ouvre-la) avant de l'intégrer : refuser toute image hors sujet
  (enfants, hôpital, contexte inadapté). Viser **20-30 visuels** au total sur l'ensemble du site.

### 3.9 — Navigation & finitions transverses
- Mettre à jour `Nav` (menu complet : Formations, Sessions, Entreprises, À propos, Contact) avec **menu mobile**
  (burger + panneau), et un lien discret vers `/admin`.
- Mettre à jour `Footer` (tous les liens, mentions légales, confidentialité).
- **Scroll-to-top** au changement de route. Transitions de page légères (fade).
- SEO basique par page : `<title>` + meta description (composant `<Seo>` maison qui set `document.title`).
- **Accessibilité** : landmarks, `aria-label`, focus visible, contrastes AA, calendrier et filtres au clavier,
  `alt` partout, `prefers-reduced-motion` respecté.
- **Responsive mobile-first** sur toutes les pages (grilles 1 colonne, hero clam#, tableaux admin scrollables).

---

## 4. DÉPLOIEMENT GITHUB PAGES (à la toute fin, après validation)

⚠️ Le dossier n'est **pas encore un dépôt git**. Points d'attention SPA + GitHub Pages :

1. **Router** : GitHub Pages ne gère pas le fallback SPA. **Utiliser `HashRouter`** (le plus simple et robuste
   pour Pages) OU garder `BrowserRouter` + ajouter un `public/404.html` qui redirige vers `index.html`.
   → **Recommandation : `HashRouter`** (URLs en `/#/formations`, zéro config serveur).
2. **`vite.config.ts`** : définir `base: '/<nom-du-repo>/'` (ex. `base: '/pep-formations/'`).
3. **Déploiement** via GitHub Actions (workflow `.github/workflows/deploy.yml` : build Vite → upload artifact →
   deploy Pages) OU via le paquet `gh-pages` (`npm i -D gh-pages`, script `"deploy": "vite build && gh-pages -d dist"`).
   → **Recommandation : GitHub Actions** (rebuild auto à chaque push).
4. Étapes : `git init` → `.gitignore` (node_modules, dist) → commit initial → créer le repo
   (`gh repo create pep-formations --public --source=. --push` si `gh` est dispo, sinon me guider) →
   activer Pages (source = GitHub Actions) → vérifier l'URL publique `https://<user>.github.io/<repo>/`.
5. **Message de commit** : clair et en français. Ne PAS committer avant que j'aie validé le rendu final.

---

## 5. MÉTHODE DE TRAVAIL (importante)

1. Commence par un **plan court** des pages/étapes, puis exécute **une étape à la fois**.
2. Après chaque page : `npm run build` (doit passer, TS strict), lance le dev server, **montre-moi un screenshot**,
   et attends ma validation avant de continuer.
3. **Réutilise les composants et tokens existants** — ne réinvente pas le design system, ne change pas la direction TA-FA-M2.
4. Reste dans l'esprit **maquette** : rien de branché, tout simulé, mentions « démo » là où c'est utile.
5. À la fin seulement : build final, revue complète des parcours (public **et** admin, mobile **et** desktop),
   puis commit + push + déploiement GitHub Pages, et donne-moi l'URL publique.

Commence par me proposer ton plan des pages et l'ordre dans lequel tu vas les construire.
