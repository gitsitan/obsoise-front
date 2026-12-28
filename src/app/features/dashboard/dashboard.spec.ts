import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../environments/environment';
import { DashboardSummary } from '../../core/models/oise.dto';
import DashboardComponent from './dashboard';
import { SessionsChartComponent } from './sessions-chart.component';

const resume: DashboardSummary = {
  annee: 2024,
  anneesDisponibles: [2024, 2023],
  collectivites: {
    total: 841,
    communes: 821,
    communesUrbaines: 52,
    communesRurales: 769,
    conseilsRegionaux: 20,
    regions: 20,
    cercles: 58,
  },
  kpis: ['TX_SESSIONS', 'CA_31MARS', 'DISPO_DONNEES'].map((code) => ({
    code,
    libelle: `Indicateur ${code}`,
    unite: 'TAUX' as const,
    niveau: 'NATIONAL' as const,
    territoireCode: 'ML',
    territoire: 'Mali',
    parent: null,
    annee: 2024,
    numerateur: 1,
    denominateur: 2,
    valeur: 0.5,
    appreciation: 'MOYEN' as const,
  })),
};

describe('DashboardComponent', () => {
  beforeEach(() => {
    // Le canvas Chart.js n'existe pas dans jsdom : on remplace le graphique par un composant vide.
    TestBed.overrideComponent(SessionsChartComponent, { set: { template: '', imports: [] } });
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('affiche le chargement, puis les quatre cartes de l’API', () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Chargement');

    http.expectOne((r) => r.url === `${environment.apiUrl}/dashboard/summary`).flush(resume);
    http
      .expectOne((r) => r.url === `${environment.apiUrl}/indicateurs/TX_SESSIONS/valeurs`)
      .flush([]);
    fixture.detectChanges();

    expect(el.querySelectorAll('app-kpi-card').length).toBe(4);
    expect(el.textContent).toContain('Collectivités suivies');
    expect(el.textContent).toContain('Aucune donnée pour cette année');
    http.verify();
  });

  it('affiche un message clair avec « Réessayer » quand l’API est arrêtée', () => {
    const fixture = TestBed.createComponent(DashboardComponent);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http
      .expectOne((r) => r.url === `${environment.apiUrl}/dashboard/summary`)
      .error(new ProgressEvent('error'), { status: 0 });
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('[role="alert"]')?.textContent).toContain('Hors ligne');
    expect(el.querySelector('button')?.textContent).toContain('Réessayer');
  });
});
