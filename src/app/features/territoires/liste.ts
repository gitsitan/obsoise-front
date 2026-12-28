import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators as V } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, debounceTime, distinctUntilChanged, of, switchMap } from 'rxjs';
import { CHARGEMENT, Etat, avecEtat } from '../../core/http/etat';
import { CollectiviteDto, PageResponse, Territoire } from '../../core/models/oise.dto';
import { CollectiviteApiService } from '../../core/services/collectivite-api.service';
import { TerritoireApiService } from '../../core/services/territoire-api.service';
import { EtatErreurComponent } from '../../shared/components/etat-erreur.component';
import { PaginationComponent } from '../../shared/components/pagination.component';

const TAILLE_PAGE = 20;

/** Recherche et filtres région › cercle › commune. Les filtres vivent dans l'URL (queryParams). */
@Component({
  selector: 'app-territoires-liste',
  imports: [ReactiveFormsModule, RouterLink, EtatErreurComponent, PaginationComponent],
  templateUrl: './liste.html',
})
export default class TerritoiresListeComponent {
  private fb = inject(NonNullableFormBuilder);
  private router = inject(Router);
  private api = inject(CollectiviteApiService);
  private territoires = inject(TerritoireApiService);

  // Query params liés aux inputs (withComponentInputBinding)
  q = input<string>();
  region = input<string>();
  cercle = input<string>();
  page = input<string>();

  filtres = this.fb.group({
    q: ['', V.maxLength(60)],
    region: [''],
    cercle: [''],
  });

  protected regions = toSignal(
    this.territoires.regions().pipe(catchError(() => of([] as Territoire[]))),
    { initialValue: [] as Territoire[] },
  );
  protected cercles = toSignal(
    toObservable(this.region).pipe(
      switchMap((r) =>
        r ? this.territoires.cercles(r).pipe(catchError(() => of([] as Territoire[]))) : of([]),
      ),
    ),
    { initialValue: [] as Territoire[] },
  );

  private essai = signal(0);
  protected pageCourante = computed(() => Math.max(0, Number(this.page() ?? 0) || 0));
  private requete = computed(() => ({
    q: this.q() ?? '',
    region: this.region() ?? '',
    cercle: this.cercle() ?? '',
    page: this.pageCourante(),
    essai: this.essai(),
  }));

  /** switchMap : une nouvelle recherche annule la précédente, plus de résultats obsolètes. */
  protected etat = toSignal(
    toObservable(this.requete).pipe(
      switchMap(({ q, region, cercle, page }) =>
        avecEtat(this.api.list(q, page, TAILLE_PAGE, { region, cercle })),
      ),
    ),
    { initialValue: CHARGEMENT as Etat<PageResponse<CollectiviteDto>> },
  );

  constructor() {
    // L'URL est la source de vérité : on recopie ses valeurs dans le formulaire.
    effect(() => {
      this.filtres.patchValue(
        { q: this.q() ?? '', region: this.region() ?? '', cercle: this.cercle() ?? '' },
        { emitEvent: false },
      );
    });
    // La frappe est temporisée (debounceTime) : une seule requête une fois la saisie terminée.
    this.filtres.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.appliquer());
  }

  protected changerRegion(): void {
    this.filtres.controls.cercle.setValue('');
  }

  protected appliquer(page = 0): void {
    if (this.filtres.invalid) return;
    const { q, region, cercle } = this.filtres.getRawValue();
    this.router.navigate([], {
      queryParams: {
        q: q.trim() || null,
        region: region || null,
        cercle: cercle || null,
        page: page || null,
      },
    });
  }

  protected reessayer(): void {
    this.essai.update((n) => n + 1);
  }
}
