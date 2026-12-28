# ADR 0002 — Observatoire public, API en lecture seule, aucune connexion

**Statut :** accepté

## Contexte
L'observatoire est un tableau d'affichage : tout le monde peut le lire, personne n'écrit dessus.
La saisie et la validation restent dans OISE.

## Décision
Aucun écran de connexion, aucun jeton, aucun rôle. Le frontend n'appelle que des `GET` publics de
l'API NestJS. Les seuils d'appréciation sont lus dans `/api/indicateurs`, jamais recopiés. Aucun
secret n'est présent dans le code Angular : tout ce qui est dans le navigateur est public.

## Conséquences
- « Public » ne veut pas dire « sans règles » : l'API limite le débit (120 requêtes par minute et par
  adresse IP). L'intercepteur traduit le 429 et le hors ligne (statut 0) en messages clairs.
- Le frontend ne fait pas confiance aux saisies : l'API revalide et répond 400 si un filtre est invalide.
