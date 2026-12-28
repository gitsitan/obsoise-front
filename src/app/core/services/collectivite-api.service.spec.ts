import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { CollectiviteApiService } from './collectivite-api.service';

describe('CollectiviteApiService', () => {
  let service: CollectiviteApiService;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/collectivites`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CollectiviteApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('liste avec recherche et pagination', () => {
    service.list('Sadiola', 1, 10).subscribe();
    const req = http.expectOne((r) => r.url === url);
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('q')).toBe('Sadiola');
    expect(req.request.params.get('page')).toBe('1');
    expect(req.request.params.get('size')).toBe('10');
    req.flush({ content: [], page: 1, size: 10, totalElements: 0, totalPages: 0 });
  });

  it('ajoute les filtres région et cercle quand ils sont renseignés', () => {
    service.list('', 0, 20, { region: '01', cercle: '' }).subscribe();
    const req = http.expectOne((r) => r.url === url);
    expect(req.request.params.get('region')).toBe('01');
    expect(req.request.params.has('cercle')).toBe(false);
    expect(req.request.params.has('q')).toBe(false);
    req.flush({ content: [], page: 0, size: 20, totalElements: 0, totalPages: 0 });
  });

  it('charge une fiche par identifiant', () => {
    service.getById(42).subscribe();
    http.expectOne(`${url}/42`).flush({});
  });
});
