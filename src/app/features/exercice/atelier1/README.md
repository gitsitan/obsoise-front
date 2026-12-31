# Atelier pratique 1 – Initialiser ObsOISE (code corrigé, version courte)

Chaque fichier de ce dossier correspond à une étape de l'atelier. Les fichiers
sont volontairement courts et commentés pour des débutants.

| Étape | Énoncé | Corrigé |
|-------|--------|---------|
| 1 | Créer le dépôt Git et le projet Angular (routage + SCSS) | `exercice-1-depot-et-projet.md` |
| 2 | Créer les dossiers `core`, `shared` et `features/dashboard` | `exercice-2-structure.md` |
| 3 | Tableau de bord : titre, 4 cartes statiques, tableau fictif par région | `exercice-3-tableau-de-bord.ts` |
| 4 | Interfaces `IndicateurValeur`, `Collectivite`, `PageResponse<T>` | `exercice-4-interfaces.ts` |
| 5 | Première revue : nommage, responsabilités, pas de logique dans le template | `exercice-5-revue.md` |

**Livrable** : un dépôt Angular initialisé, compilable et versionné, avec une
structure par fonctionnalité et le premier écran ObsOISE.

## Tester l'exercice 3 sans toucher au tableau de bord existant

Le composant est exporté par défaut. Ajoutez temporairement une route dans
`src/app/app.routes.ts`, avant la route `**` :

```ts
{
  path: 'exercice',
  title: 'Exercice Atelier 1 · ObsOISE',
  loadComponent: () => import('./features/exercice/atelier1/exercice-3-tableau-de-bord'),
},
```

Puis `ng serve` et ouvrez http://localhost:4200/exercice. Retirez la route une
fois l'exercice terminé.
