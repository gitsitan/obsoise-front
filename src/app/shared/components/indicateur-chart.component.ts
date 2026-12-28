import { Component, computed, input } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Appreciation, IndicateurValeur, Unite } from '../../core/models/oise.dto';

const COULEURS: Record<Appreciation | 'ND', string> = {
  BON: '#1b7f3b',
  MOYEN: '#b86e00',
  FAIBLE: '#c0392b',
  ND: '#6b7280',
};

/** Les données du graphique sont dérivées des valeurs : une fonction pure, testable sans canvas. */
export function construireDonnees(
  valeurs: IndicateurValeur[],
  libelle: string,
  unite: Unite = 'TAUX',
): ChartData<'bar'> {
  const coef = unite === 'TAUX' ? 100 : 1;
  return {
    labels: valeurs.map((v) => v.territoire),
    datasets: [
      {
        label: libelle,
        data: valeurs.map(
          (v) => (v.valeur === null ? null : Math.round(v.valeur * coef * 10) / 10) as number,
        ),
        backgroundColor: valeurs.map((v) => COULEURS[v.appreciation ?? 'ND']),
      },
    ],
  };
}

/** Barres pour comparer. Le titre dit ce qu'il faut voir ; le tableau voisin sert de texte alternatif. */
@Component({
  selector: 'app-indicateur-chart',
  imports: [BaseChartDirective],
  template: `
    <div class="graphique" [style.height.px]="hauteur()">
      <canvas
        baseChart
        type="bar"
        role="img"
        [attr.aria-label]="titre() + ' : voir le tableau ci-dessous pour les valeurs'"
        [data]="data()"
        [options]="options()"
      ></canvas>
    </div>
  `,
})
export class IndicateurChartComponent {
  valeurs = input.required<IndicateurValeur[]>();
  libelle = input.required<string>();
  unite = input<Unite>('TAUX');
  /** Titre du graphique : « un graphique, un message ». */
  titre = input<string>('');

  data = computed(() => construireDonnees(this.valeurs(), this.libelle(), this.unite()));
  hauteur = computed(() => Math.max(220, this.valeurs().length * 28 + 90));
  options = computed<ChartOptions<'bar'>>(() => ({
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    plugins: {
      legend: { display: false },
      title: { display: !!this.titre(), text: this.titre() },
    },
    scales: {
      x:
        this.unite() === 'TAUX'
          ? { min: 0, max: 100, title: { display: true, text: this.libelle() } }
          : { min: 0, title: { display: true, text: this.libelle() } },
    },
  }));
}
