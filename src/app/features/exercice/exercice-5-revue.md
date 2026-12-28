# Exercice 5 – Première revue de code

Relire l'écran de l'exercice 3 avec cette grille. Cochez chaque ligne.

## Nommage
- [ ] Composants en `PascalCase`, fichiers en `kebab-case`
- [ ] Noms métier en français cohérent (`cartes`, `lignes`, `afficherTaux`)
- [ ] Une interface par concept (`IndicateurValeur`, `Collectivite`)

## Séparation des responsabilités
- [ ] Les données sont dans la classe, le template ne fait que les afficher
- [ ] Les interfaces vivent dans leur propre fichier (plus tard : `core/models`)
- [ ] Aucun appel HTTP dans un composant (viendra avec les services)

## Pas de logique métier dans le template
- [ ] Le calcul du taux est dans `afficherTaux()`, pas dans `{{ }}`
- [ ] Le cas `valeur === null` est géré (affichage « n/d »)
- [ ] Les seuils (bon / moyen / faible) ne sont pas recopiés dans le frontend

## Qualité
- [ ] `ng build` passe sans erreur ni avertissement
- [ ] Commit clair : `feat: premier écran du tableau de bord`
