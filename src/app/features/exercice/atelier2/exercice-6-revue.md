# Exercice 6 – Revue de l'atelier 2

Relisez votre code avec cette grille. Cochez chaque ligne.

## Communication parent / enfant
- [ ] Les données descendent par `input()`, les événements remontent par `output()`
- [ ] Un composant enfant ne modifie jamais directement l'état du parent
- [ ] `input.required()` pour ce qui est indispensable
- [ ] `track` utilise un identifiant stable (`c.id`), pas l'index

## Services
- [ ] Aucune donnée codée en dur dans un composant : elle vit dans `CollectiviteService`
- [ ] Le service expose une lecture seule (`asReadonly()`), pas le signal modifiable
- [ ] Le service est fourni en `providedIn: 'root'`

## Signaux
- [ ] La liste filtrée est un `computed()`, jamais une copie mise à jour à la main
- [ ] Rien n'est calculé dans le template : la logique est dans la classe
- [ ] Le cas « liste vide » est géré (`@empty`)

## Accessibilité
- [ ] Les boutons ont un nom explicite pour les lecteurs d'écran
- [ ] Les champs de recherche ont un `<label>`
- [ ] Le nombre de résultats est annoncé (`aria-live`)

## Qualité
- [ ] `ng build` passe sans erreur ni avertissement
- [ ] Commit clair : `feat: liste des collectivités filtrable et fiche`
