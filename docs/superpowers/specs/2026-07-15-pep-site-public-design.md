# Design — Site public PEP Formations (cycle 1/2)

> Date : 2026-07-15 · Auteur : Claude Code (brainstorming) · Statut : validé (design), en attente revue spec.
> Projet : maquette navigable PEP Formations et Conseils. Voir [`CLAUDE.md`](../../../CLAUDE.md) et
> [`docs/DESIGN-SYSTEM.md`](../../DESIGN-SYSTEM.md) (font foi pour tokens/composants/direction TA-FA-M2).

## 1. Contexte & portée

Reprise d'une maquette déjà commencée (Home + design system + direction validés). Objectif global :
compléter la maquette pour qu'elle soit réaliste et interactive de bout en bout, puis déployer sur GitHub Pages.

Le chantier est découpé en **deux cycles brainstorming→spec→plan→build distincts** (décision utilisateur) :

- **Cycle 1 (CE DOCUMENT) — Site public** : données enrichies, toutes les pages publiques, 404, images
  réelles, chrome partagé, prépa routing GitHub Pages.
- **Cycle 2 (ultérieur) — Espace admin fictif** : `/admin/*` (login, dashboard, formations, sessions,
  demandes, paramètres), `leads.ts`, puis **déploiement final** (git init + GitHub Actions + push).

**Règle d'or maintenue** : maquette de démonstration. Données factices en dur, aucun backend/CMS/analytics,
formulaires simulés (jamais d'envoi réel), mentions « démo / illustratif / maquette » là où utile.

### Hors périmètre de ce cycle
- Tout `/admin/*` et `src/data/leads.ts` (cycle 2).
- `git init`, workflow GitHub Actions, push, activation Pages (fin du cycle 2). On pose seulement la brique
  routing (HashRouter + `base`) pour ne rien casser plus tard.

### Critères de succès (cycle 1)
- `npm run build` passe (TS strict) après **chaque page**.
- Toutes les routes publiques rendent une vraie page (plus de `EnConstruction` générique) ; `*` → 404 soignée.
- Filtres catalogue, calendrier multi-mois, formulaire devis B2B/B2C et préremplissage query-params fonctionnent.
- Design system TA-FA-M2 respecté (aucune régression visuelle), a11y AA, responsive mobile-first.
- Chaque image intégrée est réelle (Pexels), optimisée (< 200 Ko WebP) et vérifiée visuellement.

## 2. Architecture

### 2.1 Chrome partagé — layout route (Option A validée)
Un composant `PublicLayout` monté comme **layout route** React Router 7 (`<Outlet/>`) porte, une seule fois :

- `Nav` (menu complet + burger mobile),
- `<ScrollToTop/>` (remet le scroll en haut à chaque changement de `pathname`),
- wrapper de **transition de page** (fade léger ; désactivé si `prefers-reduced-motion`),
- `<Outlet/>` (la page courante),
- `Footer` (complet).

Conséquence : `Home` est refactorée pour **retirer** sa `<Nav/>` et son `<Footer/>` en dur (désormais dans le
layout). Les autres pages ne rendent que leur contenu + un `<Seo/>`. Pages de référence `/design` et `/direction`
restent des routes hors layout public (elles gèrent leur propre chrome) — non listées dans le menu.

Structure de routing cible (`App.tsx`) :

```
<Routes>
  <Route element={<PublicLayout/>}>
    <Route path="/" element={<Home/>} />
    <Route path="/formations" element={<Catalogue/>} />
    <Route path="/formations/:slug" element={<FicheFormation/>} />
    <Route path="/sessions" element={<Sessions/>} />
    <Route path="/contact" element={<Contact/>} />
    <Route path="/entreprises" element={<Entreprises/>} />
    <Route path="/a-propos" element={<APropos/>} />
    <Route path="/mentions-legales" element={<MentionsLegales/>} />
    <Route path="/confidentialite" element={<Confidentialite/>} />
    <Route path="*" element={<NotFound/>} />
  </Route>
  <Route path="/design" element={<DesignSystem/>} />
  <Route path="/direction" element={<DirectionTAFA/>} />
</Routes>
```

### 2.2 Composants transverses (nouveaux)
- `src/components/ui/FormationCard.tsx` — carte formation factorisée depuis `FormationsPhares` (props :
  `{ formation: Formation; index?: number }`). `FormationsPhares` et `Catalogue` la consomment. Ajoutée à `ui/index.ts`.
- `src/components/Seo.tsx` — `<Seo title description? />` : effet qui set `document.title` (+ meta `description`
  via `<meta>` géré à la main). Pas de lib. Chaque page l'appelle.
- `src/components/layout/PublicLayout.tsx`, `ScrollToTop.tsx`, `PageTransition.tsx`.
- `src/components/ui/Accordion.tsx` — accordéon accessible (bouton `aria-expanded`/`aria-controls`, clavier)
  pour le programme des fiches. Coin coupé + bordure 1px, cohérent FA.

### 2.3 État & données
- Aucune persistance. Filtres catalogue/sessions = état React **local** (`useState`/`useMemo`).
- **Query params** utilisés uniquement pour le préremplissage inter-pages (fiche/session → `/contact`),
  via `useSearchParams`.
- Toutes les données restent statiques dans `src/data/`.

## 3. Modèle de données enrichi (`src/data/`)

### 3.1 `types.ts`
Étendre `Theme` à **6 catégories** :

```ts
export type Theme =
  | 'Incendie' | 'Secourisme' | 'Gestes & postures'
  | 'Habilitations' | 'Travail en hauteur' | 'Prévention des risques'
```

Étendre `Formation` (champs additifs, tous requis sauf `prix`) :

```ts
export interface ProgrammeModule { titre: string; points: string[] }

export interface Formation {
  // existants
  id: string; slug: string; titre: string; theme: Theme; accroche: string
  duree: string; modalites: Modalite[]; publics: Public[]; image: string; imageAlt: string
  // nouveaux
  objectifs: string[]
  prerequis: string
  public: string                 // description du public visé (texte libre)
  programme: ProgrammeModule[]
  modalitesPedagogiques: string
  evaluation: string
  livrables: string[]
  tarifIndicatif: string         // ex. « À partir de 180 € HT / stagiaire (indicatif) »
  accessibilitePSH: string       // mention handicap Qualiopi
  prix?: number                  // optionnel
}
```

`Session` inchangé.

### 3.2 `formations.ts` — 12 formations
Les 6 existantes (enrichies des nouveaux champs) + 6 nouvelles :

| # | slug | thème | publics |
|---|------|-------|---------|
| 1 | equipier-premiere-intervention | Incendie | B2B |
| 2 | sst-initial | Secourisme | B2B, B2C |
| 3 | sst-mac | Secourisme | B2B, B2C |
| 4 | gestes-et-postures | Gestes & postures | B2B |
| 5 | habilitation-electrique-h0b0 | Habilitations | B2B |
| 6 | evacuation-guide-file | Incendie | B2B |
| 7 | travail-en-hauteur | Travail en hauteur | B2B |
| 8 | port-du-harnais-epi-antichute | Travail en hauteur | B2B |
| 9 | risque-chimique-acd-cmr | Prévention des risques | B2B |
| 10 | recyclage-habilitation-electrique | Habilitations | B2B |
| 11 | aipr-operateur | Habilitations | B2B |
| 12 | document-unique-duerp | Prévention des risques | B2B |

Contenu réaliste et sobre (garde-fous : durées « (indicatif) », aucune promesse absolue, tarifs « indicatif »).

### 3.3 `sessions.ts` — ~40 sessions
~40 sessions générées via `inDays(n)` (déjà présent) réparties sur **3 mois glissants** (J+2 à ~J+95),
couvrant les 12 formations et plusieurs lieux (Paris 12e majoritaire + Lyon, Marseille, Lille, Bordeaux,
Nantes, Toulouse, Strasbourg). `placesRestantes` variés (3–12).

### 3.4 Nouveaux fichiers
- `temoignages.ts` — 6-8 : `{ id, nom, role, entreprise?, texte, theme?: Theme }`.
- `formateurs.ts` — 3-4 : `{ id, nom, role, bio, specialites: string[], photo, photoAlt }`.

*(`leads.ts` : cycle 2.)*

## 4. Pages publiques (ordre de construction = points de validation)

Chaque page : `npm run build` OK + revue visuelle (screenshot) + validation utilisateur **avant la suivante**.

### 4.1 `/formations` — Catalogue
- Grille responsive de `FormationCard` (1 col mobile → 2 → 3/4).
- **Filtres combinables** (état local) : thématique (6), public (B2B/B2C), modalité (Inter/Intra) + **recherche
  texte** sur le titre. Compteur de résultats, bouton « Réinitialiser », **état vide soigné**.
- Filtres = contrôles clavier-accessibles (boutons toggle `aria-pressed` ou groupe de cases), focus visible.

### 4.2 `/formations/:slug` — Fiche formation
- Récupération par slug ; introuvable → rendu `<NotFound/>`.
- Fil d'ariane (Accueil / Formations / titre).
- Hero : image (`.cut`, bordure), titre `.display`, badges (thème, modalités, publics), durée, CTA
  « Demander un devis » → `/contact?formation=<slug>`.
- Sections : objectifs, prérequis, public visé, **programme (Accordion)**, modalités pédagogiques,
  évaluation, livrables, bloc conformité + accessibilité PSH, tarif indicatif.
- **Sessions de cette formation** (filtre `sessions` par `formationId`) → lien pré-réservation
  `/contact?formation=<slug>&date=<iso>`.
- Bloc « Formations proches » (même `theme`, hors courante, max 3) via `FormationCard`.

### 4.3 `/sessions` — Calendrier + liste
- **Calendrier mensuel à points** plein format (logique extraite de `SessionsTeaser`, factorisée si utile) avec
  **navigation mois précédent/suivant** (bornée au range des sessions) ; sélection jour → sessions du jour.
- **Vue liste** alternative : toutes les sessions à venir triées par date, avec filtres **thème** et **lieu**.
- Chaque session → lien pré-réservation préremplie `/contact?formation=<slug>&date=<iso>`.
- Bascule calendrier/liste accessible (onglets ou toggle), clavier + focus.

### 4.4 `/contact` — Contact / Devis (simulé)
- **Toggle B2B / B2C** : B2B affiche entreprise + SIRET ; B2C masque ces champs.
- Champs : nom, email, téléphone, formation souhaitée (`<select>` prérempli via `?formation=`), message,
  **case consentement RGPD** (requise).
- **Validation front** : email (regex), téléphone (format FR souple), champs requis, consentement coché.
  Erreurs inline accessibles (`aria-invalid`, `aria-describedby`).
- Soumission → **écran de succès simulé** « Demande enregistrée (maquette) — aucun envoi réel ». Pas de réseau.
- Préremplissage depuis query params (`formation`, `date`).
- Bloc coordonnées : 61 Rue de Lyon, 75012 Paris · 06 52 83 18 77 · contact@pepformation.com (+ bloc adresse/
  carte statique — image ou encart, pas d'iframe externe).

### 4.5 `/entreprises` — Landing B2B
Intra/inter, processus en 4 étapes, secteurs desservis, logos clients **fictifs** (marqués), CTA devis.
Réutilise `SectionPanel tone="violet"`, `GlassCard`, `Counter`.

### 4.6 `/a-propos`
Mission, valeurs, **formateurs** (`formateurs.ts` + photos), Qualiopi (mention **fictive** explicite),
chiffres « illustratifs ».

### 4.7 `/mentions-legales` + `/confidentialite`
Pages texte simples, contenu type, en-tête marqué « maquette ». Lisibilité (largeur de lecture réduite).

### 4.8 404
Page dédiée : `.display` + `.title-signal`, onde `PulseLine`, message clair, liens retour (accueil, catalogue,
contact). Remplace `EnConstruction` dans la route `*` (à l'intérieur du `PublicLayout`).

## 5. Transverses (design system, motion, a11y)

- **Réutilisation stricte** des primitives `@/components/ui` et des tokens `global.css`. Ne pas réinventer.
- Titres `.display` (+ `.title-signal`), monochromes. Cartes/boutons/images `.cut`/`.cut-sm` + `border-ink/25`.
  **Orange = action uniquement**, **turquoise = données**. Pas de `rounded-*` (sauf points).
- **Motion** : `useReveal` pour les apparitions ; transitions de page fade. **Toujours** fallback
  `prefers-reduced-motion` (via `prefersReducedMotion()` de `LenisProvider`).
- **A11y AA** : landmarks (`main`/`nav`/`footer`), `aria-label`, focus visible, navigation clavier complète
  (calendrier, filtres, accordéon, burger, onglets), contrastes, `alt` partout, `aria-live` sur zones dynamiques.
- **Responsive mobile-first** partout (grilles 1 col, hero `clamp`, menu burger, blocs empilés).
- **Garde-fous éditoriaux** : durées « (indicatif) », données chiffrées « illustratif / maquette »,
  aucune promesse absolue, ton clair.

## 6. Images (Pexels réelles)

- Script `tools/optimize-pexels.mjs` (modèle des `tools/optimize-*.mjs` existants) : liste
  `{ url Pexels CDN, out: 'public/images/<nom>.webp' }`, `sharp` → **WebP q80, largeur max 1600**, cible **< 200 Ko**.
- URL type : `https://images.pexels.com/photos/<ID>/pexels-photo-<ID>.jpeg?auto=compress&cs=tinysrgb&w=1600`.
- **Shot list cible (~20-26 visuels)** : feu réel/extincteur · secourisme mannequin/défibrillateur · salle de
  formation adultes · formateur en action · travail en hauteur/harnais · armoire/coffret électrique · chantier/EPI ·
  entrepôt/manutention · réunion entreprise B2B · risque chimique (EPI/étiquetage) · AIPR/travaux près réseaux ·
  poignée de main / devis · bureaux · **3-4 portraits formateurs** · 2-3 visuels témoins/ambiance.
- **Chaque image ouverte et vérifiée visuellement** avant intégration ; refus de tout hors-sujet (enfants,
  hôpital, contexte inadapté). Chaque `<img>` : `alt` descriptif + `loading="lazy"` (sauf hero), ratio cohérent,
  `.cut` + bordure.

## 7. Routing / prépa déploiement

- Bascule `BrowserRouter` → **`HashRouter`** dans [`src/main.tsx`](../../../src/main.tsx) (URLs `/#/…`, zéro
  config serveur, pas de 404 au refresh sur Pages).
- Ajouter `base: '/<repo>/'` dans [`vite.config.ts`](../../../vite.config.ts) (nom de repo à confirmer au moment
  du déploiement ; valeur par défaut proposée `'/pep-formations/'`).
- `git init`, `.gitignore`, workflow `.github/workflows/deploy.yml`, push, activation Pages : **cycle 2, fin**.

## 8. Notes de mise en œuvre

- Un seul `<Seo/>` par page ; titres format « <Page> — PEP Formations et Conseils ».
- Refactor `Home` = uniquement retrait Nav/Footer (chirurgical), pas de reprise des sections validées.
- `git commit` du présent spec **impossible pour l'instant** (dépôt non initialisé, `git init` différé au cycle 2) :
  le fichier est versionné dès l'initialisation git. Pas de blocage.
