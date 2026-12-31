import { Component, signal } from '@angular/core';
import { Kpi, KpiCardComponent } from './exercice-1-composants';

/**
 * Exercice 3 – Faire remonter l'événement `open` d'une carte vers le parent.
 *
 * Le circuit complet :
 *
 *    1. L'utilisateur clique sur « Détail » dans la carte.
 *    2. La carte exécute  open.emit('TX_SESSIONS').
 *    3. Le parent, qui écoute (open)="ouvrir($event)", reçoit 'TX_SESSIONS'.
 *    4. ouvrir() met à jour le signal ; l'écran se redessine tout seul.
 *
 * Les données descendent par input(), les événements remontent par output().
 */
@Component({
  selector: 'app-exercice-evenement-open',
  // Un composant standalone déclare ici ce qu'il utilise dans son template.
  // Oublier KpiCardComponent => erreur « app-exercice-kpi-card n'est pas un élément connu ».
  imports: [KpiCardComponent],
  template: `
    <h2>Indicateurs de la collectivité</h2>

    <div class="grille">
      @for (kpi of kpis; track kpi.code) {
        <!--
          [kpi]="kpi"      : liaison de propriété, parent → enfant (input).
          (open)="ouvrir($event)" : liaison d'événement, enfant → parent (output).
          $event vaut ici le string passé à open.emit(...).
        -->
        <app-exercice-kpi-card [kpi]="kpi" (open)="ouvrir($event)" />
      }
    </div>

    <!-- @if affiche le bloc seulement si le signal contient une valeur. -->
    @if (codeOuvert(); as code) {
      <p role="status">Indicateur demandé : <strong>{{ code }}</strong></p>
    }
  `,
  styles: `
    .grille {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    }
  `,
})
export default class ExerciceEvenementOpen {
  readonly kpis: Kpi[] = [
    { code: 'TX_SESSIONS', libelle: 'Taux de tenue des sessions', valeur: '78 %' },
    { code: 'PART_FEMMES', libelle: 'Part des femmes élues présentes', valeur: '21 %' },
    { code: 'DELAI_PV', libelle: 'Délai moyen de dépôt du PV', valeur: '12 j' },
  ];

  /** Le code de l'indicateur demandé ; null tant qu'on n'a rien ouvert. */
  readonly codeOuvert = signal<string | null>(null);

  /** Appelée à chaque (open) d'une carte. Plus tard : naviguer vers /indicateurs/:code. */
  ouvrir(code: string): void {
    // set() remplace la valeur du signal ; Angular met à jour le template.
    this.codeOuvert.set(code);
  }
}
