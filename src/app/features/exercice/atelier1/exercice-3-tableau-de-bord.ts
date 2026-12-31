import { Component } from '@angular/core';
import { IndicateurValeur } from './exercice-4-interfaces';

/**
 * Exercice 3 – Premier écran : le tableau de bord.
 * Un titre, quatre cartes d'indicateurs statiques et un tableau fictif
 * des taux par région. Les données sont fictives : l'API arrive à l'atelier 4.
 */

interface CarteKpi {
  libelle: string;
  valeur: string;
}

@Component({
  selector: 'app-exercice-tableau-de-bord',
  template: `
    <h1>Tableau de bord</h1>

    <section aria-labelledby="titre-cartes" class="grille-cartes">
      <h2 id="titre-cartes">Chiffres clés 2024</h2>
      @for (carte of cartes; track carte.libelle) {
        <article class="carte">
          <h3>{{ carte.libelle }}</h3>
          <strong>{{ carte.valeur }}</strong>
        </article>
      }
    </section>

    <section aria-labelledby="titre-regions">
      <h2 id="titre-regions">Taux de tenue des sessions par région</h2>
      <table>
        <caption class="sr-only">
          Taux de tenue des sessions ordinaires par région
        </caption>
        <thead>
          <tr>
            <th scope="col">Région</th>
            <th scope="col">Sessions tenues</th>
            <th scope="col">Sessions prévues</th>
            <th scope="col">Taux</th>
          </tr>
        </thead>
        <tbody>
          @for (ligne of lignes; track ligne.territoire) {
            <tr>
              <th scope="row">{{ ligne.territoire }}</th>
              <td>{{ ligne.numerateur }}</td>
              <td>{{ ligne.denominateur }}</td>
              <!-- Le calcul est fait dans la classe, pas ici. -->
              <td>{{ afficherTaux(ligne) }}</td>
            </tr>
          }
        </tbody>
      </table>
    </section>
  `,
  styles: `
    .grille-cartes {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); /* bonus : responsive */
    }
    .carte {
      border: 1px solid #ccc;
      border-radius: 0.5rem;
      padding: 1rem;
    }
    .carte strong {
      font-size: 1.75rem;
    }
    .grille-cartes h2 {
      grid-column: 1 / -1;
    }
    table {
      border-collapse: collapse;
      width: 100%;
    }
    th,
    td {
      border-bottom: 1px solid #ddd;
      padding: 0.5rem;
      text-align: left;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }
  `,
})
export default class ExerciceTableauDeBord {
  // Quatre cartes statiques.
  readonly cartes: CarteKpi[] = [
    { libelle: 'Collectivités suivies', valeur: '703' },
    { libelle: 'Taux de tenue des sessions', valeur: '78 %' },
    { libelle: 'Part des femmes élues présentes', valeur: '21 %' },
    { libelle: 'Délai moyen de dépôt du PV', valeur: '12 j' },
  ];

  // Tableau fictif : même interface que celle de l'exercice 4.
  readonly lignes: IndicateurValeur[] = [
    { code: 'TX_SESSIONS', territoire: 'Kayes', annee: 2024, numerateur: 80, denominateur: 100, valeur: 0.8 },
    { code: 'TX_SESSIONS', territoire: 'Koulikoro', annee: 2024, numerateur: 72, denominateur: 100, valeur: 0.72 },
    { code: 'TX_SESSIONS', territoire: 'Sikasso', annee: 2024, numerateur: 90, denominateur: 100, valeur: 0.9 },
    { code: 'TX_SESSIONS', territoire: 'Ségou', annee: 2024, numerateur: 0, denominateur: 0, valeur: null },
  ];

  /** Un taux null s'affiche « n/d » (non disponible), jamais « NaN % ». */
  afficherTaux(ligne: IndicateurValeur): string {
    return ligne.valeur === null ? 'n/d' : `${Math.round(ligne.valeur * 100)} %`;
  }
}
