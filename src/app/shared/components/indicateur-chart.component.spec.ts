import { IndicateurValeur } from '../../core/models/oise.dto';
import { construireDonnees } from './indicateur-chart.component';

const v = (
  territoire: string,
  valeur: number | null,
  appreciation: IndicateurValeur['appreciation'],
) => ({ territoire, valeur, appreciation }) as IndicateurValeur;

describe('construireDonnees', () => {
  it('convertit un taux en pourcentage et colore selon l’appréciation', () => {
    const d = construireDonnees(
      [v('Kayes', 0.7386, 'MOYEN'), v('Sikasso', 0.02, 'FAIBLE'), v('Ségou', null, null)],
      'Taux de tenue des sessions (%)',
      'TAUX',
    );
    expect(d.labels).toEqual(['Kayes', 'Sikasso', 'Ségou']);
    expect(d.datasets[0].data).toEqual([73.9, 2, null]);
    expect((d.datasets[0].backgroundColor as string[]).length).toBe(3);
  });

  it('garde les jours tels quels', () => {
    const d = construireDonnees([v('Kayes', 12.4, 'BON')], 'Délai du PV (jours)', 'JOURS');
    expect(d.datasets[0].data).toEqual([12.4]);
  });
});
