import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { QualiteApiService } from './qualite-api.service';

describe('QualiteApiService', () => {
  it('filtre les anomalies par type et région', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(QualiteApiService);
    const http = TestBed.inject(HttpTestingController);

    service.anomalies(2, 20, { type: 'PV_AVANT_SESSION', region: '03' }).subscribe();
    const req = http.expectOne((r) => r.url === `${environment.apiUrl}/qualite/anomalies`);
    expect(req.request.params.get('type')).toBe('PV_AVANT_SESSION');
    expect(req.request.params.get('region')).toBe('03');
    expect(req.request.params.get('page')).toBe('2');
    req.flush({ content: [], page: 2, size: 20, totalElements: 0, totalPages: 0, parType: [] });
    http.verify();
  });
});
