import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { IndicateurValeur } from '../models/oise.dto';
import { IndicateurApiService } from './indicateur-api.service';

describe('IndicateurApiService', () => {
  let service: IndicateurApiService;
  let http: HttpTestingController;
  const api = environment.apiUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(IndicateurApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('charge les valeurs d’un indicateur', () => {
    let result: IndicateurValeur[] | undefined;
    service.valeurs('TX_SESSIONS', 2024).subscribe((v) => (result = v)); // Arrange

    const req = http.expectOne(`${api}/indicateurs/TX_SESSIONS/valeurs?annee=2024`); // Act
    expect(req.request.method).toBe('GET');

    req.flush([
      {
        code: 'TX_SESSIONS',
        territoire: 'Kayes',
        annee: 2024,
        valeur: 0.7386,
        appreciation: 'MOYEN',
      },
    ]);
    expect(result?.length).toBe(1); // Assert
  });

  it('transmet niveau et région, sans paramètre vide', () => {
    service
      .valeurs('PART_FEMMES', 2024, { niveau: 'CERCLE', region: '01', cercle: '' })
      .subscribe();
    const req = http.expectOne((r) => r.url === `${api}/indicateurs/PART_FEMMES/valeurs`);
    expect(req.request.params.get('niveau')).toBe('CERCLE');
    expect(req.request.params.get('region')).toBe('01');
    expect(req.request.params.has('cercle')).toBe(false);
    req.flush([]);
  });

  it('ne charge le catalogue qu’une fois', () => {
    service.catalogue().subscribe();
    service.catalogue().subscribe();
    http.expectOne(`${api}/indicateurs`).flush([]);
  });

  it('remonte les erreurs HTTP à l’appelant', () => {
    let statut: number | undefined;
    service.valeurs('INCONNU', 2024).subscribe({ error: (e) => (statut = e.status) });
    http
      .expectOne(`${api}/indicateurs/INCONNU/valeurs?annee=2024`)
      .flush({ message: 'Indicateur inconnu' }, { status: 404, statusText: 'Not Found' });
    expect(statut).toBe(404);
  });
});
