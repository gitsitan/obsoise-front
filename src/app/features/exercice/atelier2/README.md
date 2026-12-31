# Atelier pratique 2 – Liste et détail (code corrigé, très commenté)

Chaque fichier correspond à une étape de l'atelier. Les commentaires expliquent
le « pourquoi » pour des débutants.

| Étape | Énoncé | Corrigé |
|-------|--------|---------|
| 1 | Créer `CollectiviteListComponent` et `KpiCardComponent` | `exercice-1-composants.ts` |
| 2 | Créer un `CollectiviteService` avec des données locales provisoires | `exercice-2-collectivite.service.ts` |
| 3 | Faire remonter l'événement `open` d'une carte vers le parent | `exercice-3-evenement-open.ts` |
| 4 | Recherche locale par nom et filtre par région | `exercice-4-recherche-et-filtre.ts` |
| 5 | Fiche collectivité qui reçoit la collectivité sélectionnée (assemble tout) | `exercice-5-fiche-collectivite.ts` |
| 6 | Revue de code | `exercice-6-revue.md` |

**Livrable** : une liste de collectivités filtrable, des cartes d'indicateurs
réutilisables qui parlent à leur parent, et une fiche collectivité.

## Installation

Les fichiers sont dans `src/app/features/exercice/atelier2/`. Ils importent les interfaces de l'atelier 1 (`../atelier1/exercice-4-interfaces`).

## Tester chaque étape

Ajoutez temporairement des routes dans `src/app/app.routes.ts`, avant la
route `**` (les composants sont exportés par défaut) :

```ts
{
  path: 'exercice-evenement',
  loadComponent: () => import('./features/exercice/atelier2/exercice-3-evenement-open'),
},
{
  path: 'exercice-recherche',
  loadComponent: () => import('./features/exercice/atelier2/exercice-4-recherche-et-filtre'),
},
{
  path: 'exercice-liste',
  title: 'Exercice Atelier 2 · ObsOISE',
  loadComponent: () => import('./features/exercice/atelier2/exercice-5-fiche-collectivite'),
},
```

Puis `ng serve` et ouvrez http://localhost:4200/exercice-liste. Retirez les
routes à la fin de l'exercice.

> Vérifié : les fichiers passent la compilation Angular (`ngc`, mode strict des templates).
