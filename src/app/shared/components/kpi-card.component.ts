import { Component, input, output } from '@angular/core';
import { Kpi } from '../../core/models/oise.dto';
import { ValeurIndicateurPipe } from '../pipes/valeur-indicateur.pipe';
import { AppreciationBadgeComponent } from './appreciation-badge.component';

/** Parent → enfant : input(). Enfant → parent : output(). Le parent décide. */
@Component({
  selector: 'app-kpi-card',
  imports: [ValeurIndicateurPipe, AppreciationBadgeComponent],
  template: `
    <article class="carte kpi">
      <h3>{{ kpi().libelle }}</h3>
      <strong class="kpi-valeur">{{ kpi().valeur | valeurIndicateur: kpi().unite }}</strong>
      @if (kpi().appreciation) {
        <app-appreciation-badge [appreciation]="kpi().appreciation" />
      }
      <button type="button" class="bouton" (click)="open.emit(kpi().code)">
        Détail<span class="sr-only"> : {{ kpi().libelle }}</span>
      </button>
    </article>
  `,
})
export class KpiCardComponent {
  // parent → enfant
  kpi = input.required<Kpi>();
  // enfant → parent
  open = output<string>();
}
