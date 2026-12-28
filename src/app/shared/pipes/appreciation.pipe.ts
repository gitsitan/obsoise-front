import { Pipe, PipeTransform } from '@angular/core';
import { Appreciation, Sens } from '../../core/models/oise.dto';

/**
 * Même règle que l'exercice 3 du cahier :
 * =SI(taux>=0,8;"Bon";SI(taux>=0,5;"Moyen";"Faible")).
 * Les valeurs 0,8 et 0,5 ne sont que des défauts : l'observatoire passe toujours
 * les seuils lus dans /api/indicateurs. Pour un indicateur « moins, c'est mieux »
 * (sens BAS, ex. délai du PV), les comparaisons s'inversent.
 */
@Pipe({ name: 'appreciation' })
export class AppreciationPipe implements PipeTransform {
  transform(taux: number | null, bon = 0.8, moyen = 0.5, sens: Sens = 'HAUT'): Appreciation | null {
    if (taux === null || Number.isNaN(taux)) return null;
    if (sens === 'HAUT') {
      if (taux >= bon) return 'BON';
      if (taux >= moyen) return 'MOYEN';
      return 'FAIBLE';
    }
    if (taux <= bon) return 'BON';
    if (taux <= moyen) return 'MOYEN';
    return 'FAIBLE';
  }
}
