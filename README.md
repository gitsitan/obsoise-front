# ObsOISE — l'observatoire public de la base OISE (frontend Angular)

Projet fil rouge de la formation **« Développer des applications web avec Angular »** (60 h, 15 jours de 4 h) de la
Direction générale des Collectivités territoriales (DGCT). Il suit le support de cours
`Cours_Angular_DGCT_Observatoire_OISE_15j.pptx` : observatoire **public, sans compte ni connexion**, branché sur
l'API NestJS fournie (`obsoise-api`, **requêtes GET uniquement**).

C'est la **version complète et fonctionnelle** : le projet tel qu'il doit être à la fin du jour 15.
Chaque jour de formation correspond à un morceau du code (voir le tableau plus bas).

## Démarrer

Prérequis : Node.js 22 LTS, npm, Angular CLI (`npm install -g @angular/cli`), l'API ObsOISE lancée.

```bash
# 1. L'API (dossier voisin obsoise-api, voir son README) : http://localhost:8080/api/docs
# 2. Le frontend
npm install
ng serve -o          # http://localhost:4200
```

L'adresse de l'API est **centralisée** dans `src/environments/environment.ts` (`apiUrl`). L'API autorise l'origine
du frontend via sa variable `CORS_ORIGIN` (par défaut `http://localhost:4200`) ; une erreur CORS se voit côté
navigateur comme un statut `0` (« Hors ligne »).

| Commande | Rôle |
|---|---|
| `npm start` | serveur de développement |
| `npm test` / `npm run test:ci` | tests unitaires (Vitest, `HttpTestingController`) |
| `npm run build:prod` | build de production (remplace `environment.ts` par `environment.prod.ts`) |
| `npm run format:check` | contrôle du formatage (Prettier), utilisé par la CI |

## Les quatre espaces

| Espace | Route | Contenu |
|---|---|---|
| Tableau de bord | `/tableau-de-bord?annee=` | quatre cartes (collectivités, sessions tenues, CA dans les délais, complétude) et graphique par région |
| Territoires | `/territoires?q=&region=&cercle=&page=`, `/territoires/:id` | recherche (temporisée) et filtres région › cercle, liste paginée ; fiche d'une collectivité |
| Indicateurs | `/indicateurs`, `/indicateurs/:code?annee=&niveau=&region=&recherche=&page=` | catalogue et seuils ; tableau, graphique et appréciation Bon / Moyen / Faible |
| Qualité des données | `/qualite?type=&region=&page=` | fiches OISE incohérentes à signaler aux collectivités |

Toutes les URL, filtres compris, sont partageables et survivent au rechargement (F5). Toute adresse inconnue
affiche une page 404.

## Structure (par fonctionnalité)

```
src/app/
├── core/            # la salle des machines
│   ├── models/      # DTO TypeScript du contrat OpenAPI (oise.dto.ts)
│   ├── services/    # CollectiviteApiService, IndicateurApiService, QualiteApiService, …, IndicateurStore
│   └── http/        # chargement.interceptor.ts, erreurs.ts, etat.ts (chargement | ok | erreur)
├── shared/          # la boîte à outils : KpiCard, AppreciationPipe, badge, pagination, graphique, 404
├── features/
│   ├── dashboard/   # tableau de bord + SessionsChartComponent
│   ├── territoires/ # liste et fiche
│   ├── indicateurs/ # catalogue et page d'un indicateur (formulaire de filtres)
│   └── qualite/     # anomalies
├── app.config.ts    # provideRouter, provideHttpClient(withInterceptors), provideCharts
└── app.routes.ts    # routes chargées à la demande (loadComponent) + '**'
```

Choix du support appliqués : composants **standalone**, `inject()`, `signal()` / `computed()`, `input()` / `output()`,
`@if` / `@for … track` / `@switch` / `@let`, Reactive Forms typés, `HttpClient` + RxJS (`debounceTime`,
`distinctUntilChanged`, `switchMap`), `ng2-charts`, intercepteur fonctionnel.

## Le cours, jour par jour

| Jours | Notion | Où la voir dans le code |
|---|---|---|
| J1–J3 | structure, TypeScript, premier composant | arborescence `core/ shared/ features/`, `core/models/oise.dto.ts` |
| J4–J5 | cycle de vie, templates, `input()`/`output()`, services, signaux | `shared/components/kpi-card.component.ts`, `core/services/indicateur.store.ts`, `features/dashboard/dashboard.ts` |
| J6 | état, liste, détail, routeur | `app.routes.ts`, `features/territoires/` |
| J7–J8 | Reactive Forms, validation, accessibilité, queryParams | `features/indicateurs/filtres.form.ts`, `detail.html`, `liste.ts` |
| J9–J10 | contrat Swagger, DTO, `HttpClient`, services API, RxJS, graphiques, seuils | `core/services/*-api.service.ts`, `shared/components/indicateur-chart.component.ts`, `shared/pipes/appreciation.pipe.ts` |
| J11 | intercepteur, erreurs HTTP | `core/http/chargement.interceptor.ts`, `core/http/erreurs.ts`, `shared/components/etat-erreur.component.ts` |
| J12 | tests, sécurité, qualité | `*.spec.ts`, ADR dans `docs/adr/` |
| J13–J15 | performance, Docker, CI, documentation | `loadComponent`, `Dockerfile`, `docker-compose.yml`, `.github/workflows/ci.yml` |

## Gestion des erreurs HTTP

| Statut | Message affiché | Réessayer |
|---|---|---|
| 0 | Hors ligne (API arrêtée, réseau coupé, CORS) | oui |
| 400 | Filtre invalide | non |
| 404 | Introuvable, retour à la liste | non |
| 429 | Trop de requêtes (limite : 120 par minute et par IP) | oui |
| 500 et autres | Message générique, jamais de détail interne | oui |

L'intercepteur affiche le chargement global (le compteur redescend même en cas d'erreur grâce à `finalize`) et
notifie le hors ligne et le 429 ; les autres erreurs remontent à la page, qui affiche l'état d'erreur.
**Test de robustesse** (atelier 5) : arrêter l'API pendant la navigation, puis lancer 150 requêtes en une minute
depuis la console : l'application doit afficher « Hors ligne » puis « Trop de requêtes » sans planter.

## Règles de l'évaluation respectées

- L'application démarre depuis ces instructions et utilise réellement l'API, sans donnée statique.
- Indicateurs et **seuils lus dans l'API** (`/api/indicateurs`), jamais recopiés ; l'appréciation affiche couleur **et** libellé.
- Chargement, vide, erreur et hors ligne sont gérés sur chaque écran.
- Aucun secret dans le code Angular ; aucune connexion ; HTML échappé par Angular (aucun `innerHTML`, aucun contournement de sécurité).
- Accessibilité : lien d'évitement, HTML sémantique, `label` liés aux champs, `role="alert"`, focus visible,
  tableaux avec en-têtes, graphiques avec titre et texte alternatif (le tableau voisin).

## Docker

```bash
cp .env.example .env        # renseigner DB_PASSWORD (le fichier .env n'est jamais committé)
docker compose up -d db     # puis restaurer la sauvegarde OISE (voir obsoise-api/README.md)
docker compose up -d --build
# http://localhost  (Nginx sert Angular et relaie /api vers l'API)
```

`docker-compose.yml` suppose les dossiers `obsoise-api/` (fourni) et `obsoise-front/` (ce projet) côte à côte.
En production, `apiUrl` vaut `/api` (proxy Nginx, voir `nginx.conf`) : une seule origine, donc pas de CORS.

## Pistes après le cours

Carte des indicateurs, export PDF des fiches, audit avancé, tests end-to-end, mise en production sur le serveur de la DGCT.
