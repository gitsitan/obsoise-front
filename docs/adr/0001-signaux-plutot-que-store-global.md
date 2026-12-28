# ADR 0001 — Des services par fonctionnalité et des signaux, pas de store global

**Statut :** accepté

## Contexte
ObsOISE est une application de consultation en lecture seule, avec quatre espaces. L'état partagé
se limite aux valeurs de l'indicateur affiché, aux filtres (portés par l'URL) et à l'état de
chargement.

## Décision
Un service par fonctionnalité (`IndicateurStore`, `ChargementService`, `NotificationService`) et des
`signal()` / `computed()` pour l'état de l'écran. RxJS sert aux flux : `HttpClient`, recherche
temporisée (`debounceTime` + `switchMap`). Les filtres vivent dans l'URL (query params) : une vue se
partage et survit au F5.

## Conséquences
- Peu de code, facile à enseigner et à tester.
- Si les états deviennent nombreux et soumis à des transitions complexes, passer à NgRx SignalStore.
