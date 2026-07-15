# Design — Espace admin fictif PEP Formations (cycle 2)

> Date : 2026-07-15 · Statut : validé par le brief initial, audit d’intégration réalisé avant implémentation.

## Portée

L’espace `/admin/*` est une démonstration entièrement locale : aucune authentification réelle, aucun backend,
aucun stockage persistant et aucun appel réseau. Les données sont clonées depuis les mocks dans un état React
partagé. Toute modification disparaît au rechargement et déclenche le message
« Modification simulée (maquette) ».

## Architecture

- `/admin/login` : connexion factice ; tout identifiant fonctionne et un bouton permet d’entrer directement.
- `/admin` : dashboard illustratif.
- `/admin/formations` : recherche, tri, édition et désactivation simulées.
- `/admin/sessions` : tableau, mini-calendrier et ajout simulé.
- `/admin/demandes` : boîte de réception issue de `src/data/leads.ts`.
- `/admin/parametres` : coordonnées et textes éditables localement.

Le sous-arbre admin est frère du `PublicLayout` afin de ne jamais afficher la navigation ou le footer publics.
`AdminDemoProvider` conserve les changements pendant la navigation interne seulement. Un garde d’accès en mémoire
redirige vers `/admin/login` après un rechargement ; il ne constitue pas une authentification.

## Direction visuelle

- Fond crème, surfaces ivoire, sidebar ink, sans grain ni aurora.
- Montserrat ExtraBold pour les titres `.display`, Cabinet Grotesk pour l’interface.
- Coins coupés et bordures fines ; aucun arrondi hors points de données.
- Orange réservé aux actions, turquoise/violet aux données et statuts.
- Bandeau permanent : « ESPACE DÉMO — données fictives, rien n’est enregistré ».

## Accessibilité et responsive

- Skip-link et focus de route sur `#admin-main`.
- Sidebar mobile avec Échap, piège de focus et restitution du focus au burger.
- Toast `role="status"` / `aria-live="polite"`.
- Tableaux sémantiques dans une région horizontalement défilable sur mobile.
- Graphiques doublés d’une représentation textuelle.
- Pages admin marquées `noindex,nofollow`.

## Garde-fous

- Aucun mot de passe n’est lu, envoyé ou conservé.
- Aucun `localStorage`, `sessionStorage`, cookie, API ou bibliothèque graphique.
- Taux de remplissage calculé avec une capacité de démonstration de 12 places, clairement marqué illustratif.
- Aucun commit ni push avant validation finale des écrans admin.
