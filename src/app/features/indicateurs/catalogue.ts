import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { CHARGEMENT, Etat, avecEtat } from '../../core/http/etat';
import { IndicateurDef } from '../../core/models/oise.dto';
import { IndicateurApiService } from '../../core/services/indicateur-api.service';
import { EtatErreurComponent } from '../../shared/components/etat-erreur.component';
import { ValeurIndicateurPipe } from '../../shared/pipes/valeur-indicateur.pipe';

/** Catalogue des indicateurs et de leurs seuils, lus depuis l'API. */
@Component({
  selector: 'app-indicateurs-catalogue',
  imports: [RouterLink, EtatErreurComponent, ValeurIndicateurPipe],
  templateUrl: './catalogue.html',
})
export default class IndicateursCatalogueComponent {
  private api = inject(IndicateurApiService);
  private essai = signal(0);

  protected etat = toSignal(
    toObservable(this.essai).pipe(switchMap(() => avecEtat(this.api.catalogue()))),
    { initialValue: CHARGEMENT as Etat<IndicateurDef[]> },
  );

  protected reessayer(): void {
    this.essai.update((n) => n + 1);
  }
}
