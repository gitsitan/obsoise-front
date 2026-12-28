# Exercice 2 – Structure par fonctionnalité

```bash
mkdir -p src/app/core src/app/shared src/app/features/dashboard
```

```
src/app/
├── core/               # une seule instance pour toute l'application
│   ├── models/         #   interfaces (DTO)
│   └── services/       #   services d'accès à l'API
├── shared/             # réutilisable partout
│   ├── components/     #   cartes, badges, pagination…
│   └── pipes/
└── features/           # un dossier par écran / fonctionnalité
    └── dashboard/      #   le tableau de bord
```

Règle simple : **core** = ce qui sert à toute l'appli, **shared** = ce qu'on
réutilise, **features** = ce que l'utilisateur voit. Une fonctionnalité ne
dépend jamais d'une autre fonctionnalité.
