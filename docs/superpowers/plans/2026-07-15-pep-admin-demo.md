# Espace admin fictif PEP — Plan d’implémentation

## Jalons de validation

1. **Socle + connexion** : données leads, provider local, garde fictif, layout distinct, bandeau, toast,
   sidebar responsive, `/admin/login`.
2. **Dashboard** : KPIs, barres CSS/SVG et dernières demandes.
3. **Formations** : tableau, recherche, tri, édition et désactivation simulées.
4. **Sessions** : tableau, mini-calendrier et formulaire d’ajout simulé.
5. **Demandes** : statuts, sélection et panneau détail.
6. **Paramètres** : coordonnées, réseaux et textes en édition locale.
7. **Revue finale** : build strict, parcours publics/admin, desktop/mobile, clavier, absence de réseau et
   disparition des changements au rechargement.
8. **Publication** : commit, push et vérification GitHub Pages après validation finale uniquement.

Chaque jalon d’écran se termine par `npm run build`, une vérification dans un navigateur réel et une capture
desktop/mobile avant de passer au suivant.
