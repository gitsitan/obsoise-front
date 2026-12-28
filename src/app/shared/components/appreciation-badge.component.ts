import { Component, input } from '@angular/core';
import { Appreciation } from '../../core/models/oise.dto';

/** Couleur ET libellé : jamais la couleur seule (accessibilité). */
@Component({
  selector: 'app-appreciation-badge',
  template: `
    @switch (appreciation()) {
      @case ('BON') {
        <b class="badge vert">Bon</b>
      }
      @case ('MOYEN') {
        <b class="badge orange">Moyen</b>
      }
      @case ('FAIBLE') {
        <b class="badge rouge">Faible</b>
      }
      @default {
        <span class="badge neutre">n/d</span>
      }
    }
  `,
})
export class AppreciationBadgeComponent {
  appreciation = input<Appreciation | null>(null);
}
