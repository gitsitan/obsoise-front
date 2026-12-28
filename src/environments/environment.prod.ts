/**
 * Production : l'API est joignable derrière le même nom d'hôte (proxy Nginx, voir nginx.conf).
 * Remplacée à la compilation par `ng build --configuration production`.
 */
export const environment = {
  production: true,
  apiUrl: '/api',
};
