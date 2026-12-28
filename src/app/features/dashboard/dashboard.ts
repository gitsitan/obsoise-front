import { Component, computed, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { map, switchMap } from 'rxjs';
import { CHARGEMENT, Etat, avecEtat } from '../../core/http/etat';
import { DashboardSummary, IndicateurValeur, Kpi } from '../../core/models/oise.dto';
import { DashboardApiService } from '../../core/services/dashboard-api.service';
import { IndicateurApiService } from '../../core/services/indicateur-api.service';
import { AppreciationBadgeComponent } from '../../shared/components/appreciation-badge.component';
import { EtatErreurComponent } from '../../shared/components/etat-erreur.component';
import { KpiCardComponent } from '../../shared/components/kpi-card.component';
import { ValeurIndicateurPipe } from '../../shared/pipes/valeur-indicateur.pipe';
import { SessionsChartComponent } from './sessions-chart.component';

interface DonneesDashboard {
  resume: DashboardSummary;
  regions: IndicateurValeur[];
}

/** Les quatre cartes du tableau de bord (slide 13). */
const CODES_CARTES = ['TX_SESSIONS', 'CA_31MARS', 'DISPO_DONNEES'];

@Component({
  selector: 'app-dashboard',
  imports: [
    RouterLink,
    KpiCardComponent,
    SessionsChartComponent,
    EtatErreurComponent,
    AppreciationBadgeComponent,
    ValeurIndicateurPipe,
  ],
  templateUrl: './dashboard.html',
})
export default class DashboardComponent {
  private api = inject(DashboardApiService);
  private indicateurs = inject(IndicateurApiService);
  private router = inject(Router);

  /** Query param ?annee=2024 (partageable, survit au F5). */
  annee = input<string>();
  private essai = signal(0);
  private requete = computed(() => ({
    annee: this.annee() ? Number(this.annee()) : undefined,
    essai: this.essai(),
  }));

  protected etat = toSignal(
    toObservable(this.requete).pipe(
      switchMap(({ annee }) =>
        avecEtat(
          this.api
            .summary(annee)
            .pipe(
              switchMap((resume) =>
                this.indicateurs
                  .valeurs('TX_SESSIONS', resume.annee, { niveau: 'REGION' })
                  .pipe(map((regions): DonneesDashboard => ({ resume, regions }))),
              ),
            ),
        ),
      ),
    ),
    { initialValue: CHARGEMENT as Etat<DonneesDashboard> },
  );

  protected cartes(d: DonneesDashboard): Kpi[] {
    const kpis = d.resume.kpis.filter((k) => CODES_CARTES.includes(k.code));
    return [
      {
        code: 'COLLECTIVITES',
        libelle: 'Collectivités suivies',
        valeur: d.resume.collectivites.total,
        unite: 'NOMBRE',
        appreciation: null,
      },
      ...CODES_CARTES.map((code) => kpis.find((k) => k.code === code)).filter((k) => !!k),
    ];
  }

  protected titreGraphique(regions: IndicateurValeur[]): string {
    const faibles = regions.filter((r) => r.valeur !== null && r.valeur < 0.5).length;
    return `${faibles} région(s) sous 50 % de sessions saisies`;
  }

  protected changerAnnee(valeur: string): void {
    this.router.navigate([], {
      queryParams: { annee: valeur || null },
      queryParamsHandling: 'merge',
    });
  }

  protected ouvrirIndicateur(code: string, annee: number): void {
    if (code === 'COLLECTIVITES') {
      this.router.navigate(['/territoires']);
    } else {
      this.router.navigate(['/indicateurs', code], { queryParams: { annee } });
    }
  }

  protected reessayer(): void {
    this.essai.update((n) => n + 1);
  }
}
