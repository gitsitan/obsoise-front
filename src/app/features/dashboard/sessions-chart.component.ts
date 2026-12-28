import { Component, input } from '@angular/core';
import { IndicateurValeur } from '../../core/models/oise.dto';
import { IndicateurChartComponent } from '../../shared/components/indicateur-chart.component';

/** Taux de tenue des sessions par région (graphique du tableau de bord). */
@Component({
  selector: 'app-sessions-chart',
  imports: [IndicateurChartComponent],
  template: `
    <app-indicateur-chart
      [valeurs]="valeurs()"
      libelle="Taux de tenue des sessions (%)"
      [titre]="titre()"
    />
  `,
})
export class SessionsChartComponent {
  valeurs = input.required<IndicateurValeur[]>();
  titre = input('');
}
