/**
 * Exercice 4 – Définir les interfaces.
 *
 * Une interface décrit la forme d'un objet : TypeScript nous prévient à la
 * compilation si on oublie un champ ou si on se trompe de type.
 */

/** Valeur d'un indicateur pour un territoire et une année. */
export interface IndicateurValeur {
  code: string; // ex. 'TX_SESSIONS'
  territoire: string; // ex. 'Kayes'
  annee: number; // ex. 2024
  numerateur: number;
  denominateur: number;
  /** Taux entre 0 et 1. `null` si le dénominateur vaut 0 (division impossible). */
  valeur: number | null;
}

/** Une collectivité territoriale (commune ou conseil régional). */
export interface Collectivite {
  id: number;
  code: string; // ex. '0110010101'
  nom: string; // ex. 'Sadiola'
  type: 'COMMUNE_URBAINE' | 'COMMUNE_RURALE' | 'CONSEIL_REGIONAL';
  region: string;
  cercle: string | null; // un conseil régional n'a pas de cercle
}

/**
 * Réponse paginée de l'API. Le `<T>` est un « type à choisir plus tard » :
 * PageResponse<Collectivite> contient des collectivités,
 * PageResponse<IndicateurValeur> contient des valeurs d'indicateurs.
 */
export interface PageResponse<T> {
  content: T[];
  page: number; // numéro de la page, à partir de 0
  size: number; // éléments par page
  totalElements: number;
  totalPages: number;
}

// --- Petit test à faire dans l'éditeur : les erreurs doivent apparaître ---

export const exemple: PageResponse<Collectivite> = {
  content: [
    {
      id: 1,
      code: '0110010101',
      nom: 'Sadiola',
      type: 'COMMUNE_RURALE',
      region: 'Kayes',
      cercle: 'Kéniéba',
    },
  ],
  page: 0,
  size: 20,
  totalElements: 1,
  totalPages: 1,
};
