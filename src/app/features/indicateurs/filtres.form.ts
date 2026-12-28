import { NonNullableFormBuilder, Validators as V } from '@angular/forms';
import { Niveau } from '../../core/models/oise.dto';

export const ANNEE_MIN = 2020;
/** Année la plus récente acceptée : l'année en cours (au moins 2026, valeur du cours). */
export const ANNEE_MAX = Math.max(2026, new Date().getFullYear());

/**
 * Formulaire de filtres d'un indicateur (slide 3.2). Il ne sauvegarde rien :
 * il construit la requête envoyée à l'API, qui revalide de son côté (400 si invalide).
 */
export function creerFiltres(fb: NonNullableFormBuilder) {
  return fb.group({
    annee: [2024, [V.required, V.min(ANNEE_MIN), V.max(ANNEE_MAX)]],
    niveau: ['REGION' as Niveau, V.required],
    region: [''], // facultatif
    indicateur: ['TX_SESSIONS', V.required],
    recherche: ['', V.maxLength(60)],
  });
}
