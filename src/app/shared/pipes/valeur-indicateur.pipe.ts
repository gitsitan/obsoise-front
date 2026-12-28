import { formatNumber, formatPercent } from '@angular/common';
import { LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';
import { Unite } from '../../core/models/oise.dto';

/** Affiche une valeur selon son unité : un taux en %, un délai en jours, un effectif en nombre. */
@Pipe({ name: 'valeurIndicateur' })
export class ValeurIndicateurPipe implements PipeTransform {
  private locale = inject(LOCALE_ID);

  transform(valeur: number | null, unite: Unite | 'NOMBRE' = 'TAUX'): string {
    if (valeur === null || Number.isNaN(valeur)) return 'n/d';
    switch (unite) {
      case 'TAUX':
        return formatPercent(valeur, this.locale, '1.0-1');
      case 'JOURS':
        return `${formatNumber(valeur, this.locale, '1.0-1')} j`;
      default:
        return formatNumber(valeur, this.locale, '1.0-0');
    }
  }
}
