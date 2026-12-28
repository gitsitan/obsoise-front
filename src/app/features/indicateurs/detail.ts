import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, combineLatest, of, switchMap, tap } from 'rxjs';
import { CHARGEMENT, Etat, avecEtat } from '../../core/http/etat';
import { IndicateurDef, Niveau, NIVEAUX, Territoire } from '../../core/models/oise.dto';
import { IndicateurApiService } from '../../core/services/indicateur-api.service';
import { IndicateurStore } from '../../core/services/indicateur.store';
import { TerritoireApiService } from '../../core/services/territoire-api.service';
import { AppreciationBadgeComponent } from '../../shared/components/appreciation-badge.component';
import { EtatErreurComponent } from '../../shared/components/etat-erreur.component';
import { IndicateurChartComponent } from '../../shared/components/indicateur-chart.component';
import { PaginationComponent } from '../../shared/components/pagination.component';
import { AppreciationPipe } from '../../shared/pipes/appreciation.pipe';
import { ValeurIndicateurPipe } from '../../shared/pipes/valeur-indicateur.pipe';
import { ANNEE_MAX, ANNEE_MIN, creerFiltres } from './filtres.form';

const TAILLE_PAGE = 20;
const LIBELLES_NIVEAU: Record<Niveau, string> = {
  NATIONAL: 'National',
  REGION: 'Région',
  CERCLE: 'Cercle',
  COLLECTIVITE: 'Collectivité',
};

interface DonneesIndicateur {
  catalogue: IndicateurDef[];
  def: IndicateurDef | undefined;
}

const normaliser = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Page d'un indicateur : filtres, tableau par territoire, graphique, appréciation Bon / Moyen / Faible. */
@Component({
  selector: 'app-indicateur-detail',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    EtatErreurComponent,
    IndicateurChartComponent,
    PaginationComponent,
    AppreciationBadgeComponent,
    AppreciationPipe,
    ValeurIndicateurPipe,
  ],
  templateUrl: './detail.html',
})
export default class IndicateurDetailComponent {
  private fb = inject(NonNullableFormBuilder);
  private router = inject(Router);
  private api = inject(IndicateurApiService);
  private territoires = inject(TerritoireApiService);
  protected store = inject(IndicateurStore);

  protected readonly niveaux = NIVEAUX.map((n) => ({ code: n, libelle: LIBELLES_NIVEAU[n] }));
  protected readonly anneeMin = ANNEE_MIN;
  protected readonly anneeMax = ANNEE_MAX;

  // Paramètre de route :code et query params (liés aux inputs)
  code = input.required<string>();
  annee = input<string>();
  niveau = input<string>();
  region = input<string>();
  recherche = input<string>();
  page = input<string>();

  filtres = creerFiltres(this.fb);

  protected regions = toSignal(
    this.territoires.regions().pipe(catchError(() => of([] as Territoire[]))),
    { initialValue: [] as Territoire[] },
  );

  private essai = signal(0);
  private niveauValide = computed<Niveau>(() => {
    const n = this.niveau() as Niveau | undefined;
    return n && NIVEAUX.includes(n) ? n : 'REGION';
  });
  private requete = computed(() => ({
    code: this.code(),
    annee: this.annee() ? Number(this.annee()) : undefined,
    niveau: this.niveauValide(),
    region: this.region() ?? '',
    essai: this.essai(),
  }));

  /** Les seuils viennent du catalogue de l'API ; les valeurs alimentent le store. */
  protected etat = toSignal(
    toObservable(this.requete).pipe(
      switchMap(({ code, annee, niveau, region }) =>
        avecEtat(
          combineLatest({
            catalogue: this.api.catalogue(),
            valeurs: this.api
              .valeurs(code, annee, { niveau, region })
              .pipe(tap((v) => this.store.setValeurs(v))),
          }).pipe(
            switchMap(({ catalogue }) =>
              of<DonneesIndicateur>({ catalogue, def: catalogue.find((d) => d.code === code) }),
            ),
          ),
        ),
      ),
    ),
    { initialValue: CHARGEMENT as Etat<DonneesIndicateur> },
  );

  protected pageCourante = computed(() => Math.max(0, Number(this.page() ?? 0) || 0));

  /** Une seule source de vérité (le store) ; recherche et page sont calculées. */
  private filtrees = computed(() => {
    const mot = normaliser((this.recherche() ?? '').trim());
    const valeurs = this.store.valeurs();
    return mot ? valeurs.filter((v) => normaliser(v.territoire).includes(mot)) : valeurs;
  });
  protected totalFiltres = computed(() => this.filtrees().length);
  protected totalPages = computed(() => Math.ceil(this.filtrees().length / TAILLE_PAGE));
  protected lignes = computed(() => {
    const debut = this.pageCourante() * TAILLE_PAGE;
    return this.filtrees().slice(debut, debut + TAILLE_PAGE);
  });
  protected anneeAffichee = computed(() => this.store.valeurs()[0]?.annee ?? Number(this.annee()));

  constructor() {
    // L'URL est la source de vérité : on la recopie dans le formulaire.
    effect(() => {
      this.filtres.patchValue({
        indicateur: this.code(),
        niveau: this.niveauValide(),
        region: this.region() ?? '',
        recherche: this.recherche() ?? '',
        ...(this.annee() ? { annee: Number(this.annee()) } : {}),
      });
    });
    // Sans ?annee, l'API choisit l'année la mieux renseignée : on l'affiche dans le formulaire.
    effect(() => {
      const e = this.etat();
      if (e.statut === 'ok' && !this.annee() && this.store.valeurs().length) {
        this.filtres.patchValue({ annee: this.store.valeurs()[0].annee }, { emitEvent: false });
      }
    });
  }

  protected titreGraphique(def: IndicateurDef): string {
    return `${def.libelle} · ${this.anneeAffichee()}`;
  }

  /** Reporte les filtres dans l'URL (queryParams) pour partager et recharger la même vue. */
  protected appliquer(page = 0): void {
    if (this.filtres.invalid) return;
    const { annee, niveau, region, indicateur, recherche } = this.filtres.getRawValue();
    this.router.navigate(['/indicateurs', indicateur], {
      queryParams: {
        annee,
        niveau,
        region: region || null,
        recherche: recherche.trim() || null,
        page: page || null,
      },
    });
  }

  protected reessayer(): void {
    this.essai.update((n) => n + 1);
  }
}
