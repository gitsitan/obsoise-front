/**
 * Contrat de l'API ObsOISE côté frontend (voir Swagger : /api/docs).
 * Ce sont des interfaces, pas des entités de base de données : l'observatoire ne fait que lire.
 */

export type TypeCollectivite = 'COMMUNE_URBAINE' | 'COMMUNE_RURALE' | 'CONSEIL_REGIONAL';
export type Niveau = 'NATIONAL' | 'REGION' | 'CERCLE' | 'COLLECTIVITE';
export type Appreciation = 'BON' | 'MOYEN' | 'FAIBLE';
export type Sens = 'HAUT' | 'BAS';
export type Unite = 'TAUX' | 'JOURS';

export const NIVEAUX: readonly Niveau[] = ['NATIONAL', 'REGION', 'CERCLE', 'COLLECTIVITE'];

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface CollectiviteDto {
  id: number;
  code: string; // ex. '0110010101'
  nom: string; // ex. 'Sadiola'
  type: TypeCollectivite;
  regionCode: string;
  region: string;
  cercleCode: string | null;
  cercle: string | null;
  arrondissement: string | null;
}

export interface Territoire {
  code: string;
  nom: string;
  nbCollectivites: number;
}

export interface IndicateurDef {
  code: string;
  libelle: string;
  description: string;
  formule: string;
  unite: Unite;
  sens: Sens;
  /** Seuils lus dans l'API, jamais recopiés dans le frontend. */
  seuil: { bon: number; moyen: number };
  sources: string[];
  cahier?: string;
}

export interface IndicateurValeur {
  code: string;
  niveau: Niveau;
  territoireCode: string;
  territoire: string;
  parent: string | null;
  annee: number;
  numerateur: number;
  denominateur: number;
  /** Taux entre 0 et 1, ou nombre de jours. null si le dénominateur est nul. */
  valeur: number | null;
  appreciation: Appreciation | null;
}

export interface AnneeDisponible {
  annee: number;
  fiches: number;
}

export interface Kpi {
  code: string;
  libelle: string;
  valeur: number | null;
  unite: Unite | 'NOMBRE';
  appreciation: Appreciation | null;
}

export interface DashboardSummary {
  annee: number;
  anneesDisponibles: number[];
  collectivites: {
    total: number;
    communes: number;
    communesUrbaines: number;
    communesRurales: number;
    conseilsRegionaux: number;
    regions: number;
    cercles: number;
  };
  kpis: (IndicateurValeur & { libelle: string; unite: Unite })[];
}

export interface SessionsAnnee {
  annee: number;
  ordinaires: number;
  extraordinaires: number;
}

export interface BudgetDto {
  id: number;
  type: string;
  annee: number | null;
  dateAdoption: string | null;
  dateTransmission: string | null;
  decision: string | null;
  totalDepenses: number;
  totalRecettes: number;
}

export interface PdescDto {
  id: number;
  anneeDebut: number;
  anneeFin: number;
  dateAdoption: string | null;
  actions: number;
  coutTotal: number;
}

export interface CollectiviteDetailDto extends CollectiviteDto {
  election: {
    inscrits: number | null;
    sieges: number | null;
    dateMiseEnPlace: string | null;
  } | null;
  sessions: SessionsAnnee[];
  budgets: BudgetDto[];
  pdesc: PdescDto[];
  indicateurs: IndicateurValeur[];
}

export type TypeAnomalie =
  'DATE_HORS_PLAGE' | 'PV_AVANT_SESSION' | 'PRESENTS_SUP_SIEGES' | 'BUDGET_DESEQUILIBRE';

export const TYPES_ANOMALIE: readonly { code: TypeAnomalie; libelle: string }[] = [
  { code: 'DATE_HORS_PLAGE', libelle: 'Date hors plage' },
  { code: 'PV_AVANT_SESSION', libelle: 'PV avant la session' },
  { code: 'PRESENTS_SUP_SIEGES', libelle: 'Présents supérieurs aux sièges' },
  { code: 'BUDGET_DESEQUILIBRE', libelle: 'Budget déséquilibré' },
];

export interface AnomalieDto {
  type: TypeAnomalie;
  formulaire: string;
  ficheId: number;
  collectiviteId: number;
  collectivite: string;
  region: string;
  detail: string;
}

export interface AnomaliesPage extends PageResponse<AnomalieDto> {
  parType: { type: TypeAnomalie; nombre: number }[];
}
