import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { messageErreur } from '../../core/http/erreurs';

@Component({
  selector: 'app-etat-erreur',
  imports: [RouterLink],
  template: `
    <div class="alerte" role="alert">
      <strong>{{ message().titre }}</strong>
      <p>{{ message().detail }}</p>
      @if (message().reessayer) {
        <button type="button" class="bouton" (click)="reessayer.emit()">Réessayer</button>
      }
      @if (erreur().status === 404) {
        <a class="bouton" routerLink="/territoires">Retour à la liste</a>
      }
    </div>
  `,
})
export class EtatErreurComponent {
  erreur = input.required<HttpErrorResponse>();
  reessayer = output<void>();
  message = computed(() => messageErreur(this.erreur()));
}
