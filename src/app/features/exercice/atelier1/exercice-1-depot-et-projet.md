# Exercice 1 – Créer le dépôt Git et le projet Angular

```bash
# 1. Vérifier les outils
node -v          # Node.js 22 LTS
ng version       # Angular CLI
git --version

# 2. Créer le projet (routage + SCSS)
ng new obsoise-front --routing --style=scss
cd obsoise-front

# 3. Premier commit (ng new a déjà fait « git init »)
git add .
git commit -m "chore: initialisation du projet Angular ObsOISE"

# 4. Vérifier que ça compile et que ça démarre
ng build
ng serve         # http://localhost:4200
```

Réponses aux questions « pourquoi ? » :

- `--routing` : prépare `app.routes.ts` pour naviguer entre les écrans.
- `--style=scss` : on écrira les styles en SCSS (variables, imbrication).
- Un commit dès le premier jour : on peut toujours revenir en arrière.
