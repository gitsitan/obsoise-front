import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { combineLatest, switchMap } from 'rxjs';
import { CHARGEMENT, Etat, avecEtat } from '../../core/http/etat';
import { CollectiviteDetailDto, IndicateurDef } from '../../core/models/oise.dto';
import { CollectiviteApiService } from '../../core/services/collectivite-api.service';
import { IndicateurApiService } from '../../core/services/indicateur-api.service';
import { AppreciationBadgeComponent } from '../../shared/components/appreciation-badge.component';
import { EtatErreurComponent } from '../../shared/components/etat-erreur.component';
import { AppreciationPipe } from '../../shared/pipes/appreciation.pipe';
import { ValeurIndicateurPipe } from '../../shared/pipes/valeur-indicateur.pipe';

interface DonneesFiche {
  fiche: CollectiviteDetailDto;
  catalogue: IndicateurDef[];
}

/** Fiche d'une collectivité : élection, indicateurs, sessions, budgets et PDESC. */
@Component({
  selector: 'app-territoire-fiche',
  imports: [
    RouterLink,
    DatePipe,
    DecimalPipe,
    AppreciationBadgeComponent,
    EtatErreurComponent,
    AppreciationPipe,
    ValeurIndicateurPipe,
  ],
  templateUrl: './fiche.html',
})
export default class TerritoireFicheComponent {
  private api = inject(CollectiviteApiService);
  private indicateurs = inject(IndicateurApiService);
  private router = inject(Router);

  /** Paramètre de route :id et query param ?annee (liés aux inputs). */
  id = input.required<string>();
  annee = input<string>();
  private essai = signal(0);
  private requete = computed(() => ({
    id: Number(this.id()),
    annee: this.annee() ? Number(this.annee()) : undefined,
    essai: this.essai(),
  }));

  protected etat = toSignal(
    toObservable(this.requete).pipe(
      switchMap(({ id, annee }) =>
        avecEtat(
          combineLatest({
            fiche: this.api.getById(id, annee),
            catalogue: this.indicateurs.catalogue(),
          }),
        ),
      ),
    ),
    { initialValue: CHARGEMENT as Etat<DonneesFiche> },
  );

  protected definition(catalogue: IndicateurDef[], code: string): IndicateurDef | undefined {
    return catalogue.find((d) => d.code === code);
  }

  protected changerAnnee(valeur: string): void {
    const annee = Number(valeur);
    if (Number.isInteger(annee) && annee >= 2000 && annee <= 2100) {
      this.router.navigate([], { queryParams: { annee }, queryParamsHandling: 'merge' });
    }
  }

  protected reessayer(): void {
    this.essai.update((n) => n + 1);
  }
}
