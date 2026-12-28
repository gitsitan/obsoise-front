import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { CHARGEMENT, Etat, avecEtat } from '../../core/http/etat';
import {
  AnomaliesPage,
  Territoire,
  TYPES_ANOMALIE,
  TypeAnomalie,
} from '../../core/models/oise.dto';
import { QualiteApiService } from '../../core/services/qualite-api.service';
import { TerritoireApiService } from '../../core/services/territoire-api.service';
import { EtatErreurComponent } from '../../shared/components/etat-erreur.component';
import { PaginationComponent } from '../../shared/components/pagination.component';

const TAILLE_PAGE = 20;

/** Fiches OISE incohérentes à signaler aux collectivités : on corrige à la source, dans OISE. */
@Component({
  selector: 'app-anomalies',
  imports: [RouterLink, EtatErreurComponent, PaginationComponent],
  templateUrl: './anomalies.html',
})
export default class AnomaliesComponent {
  private api = inject(QualiteApiService);
  private territoires = inject(TerritoireApiService);
  private router = inject(Router);

  protected readonly types = TYPES_ANOMALIE;
  type = input<string>();
  region = input<string>();
  page = input<string>();

  protected regions = toSignal(
    this.territoires.regions().pipe(catchError(() => of([] as Territoire[]))),
    { initialValue: [] as Territoire[] },
  );

  private essai = signal(0);
  protected pageCourante = computed(() => Math.max(0, Number(this.page() ?? 0) || 0));
  private requete = computed(() => ({
    type: (this.type() ?? '') as TypeAnomalie | '',
    region: this.region() ?? '',
    page: this.pageCourante(),
    essai: this.essai(),
  }));

  protected etat = toSignal(
    toObservable(this.requete).pipe(
      switchMap(({ type, region, page }) =>
        avecEtat(this.api.anomalies(page, TAILLE_PAGE, { type, region })),
      ),
    ),
    { initialValue: CHARGEMENT as Etat<AnomaliesPage> },
  );

  protected libelleType(code: TypeAnomalie): string {
    return this.types.find((t) => t.code === code)?.libelle ?? code;
  }

  protected filtrer(type: string, region: string, page = 0): void {
    this.router.navigate([], {
      queryParams: { type: type || null, region: region || null, page: page || null },
    });
  }

  protected reessayer(): void {
    this.essai.update((n) => n + 1);
  }
}
