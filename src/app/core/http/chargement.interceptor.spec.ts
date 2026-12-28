import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ChargementService } from '../services/chargement.service';
import { NotificationService } from '../services/notification.service';
import { chargementInterceptor } from './chargement.interceptor';

describe('chargementInterceptor', () => {
  let http: HttpClient;
  let ctrl: HttpTestingController;
  let chargement: ChargementService;
  let notif: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([chargementInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    ctrl = TestBed.inject(HttpTestingController);
    chargement = TestBed.inject(ChargementService);
    notif = TestBed.inject(NotificationService);
  });

  afterEach(() => ctrl.verify());

  it('active le chargement pendant l’appel puis le coupe', () => {
    http.get('/x').subscribe();
    expect(chargement.actif()).toBe(true);
    ctrl.expectOne('/x').flush({});
    expect(chargement.actif()).toBe(false);
  });

  it('coupe le chargement même en cas d’erreur (finalize)', () => {
    http.get('/x').subscribe({ error: () => undefined });
    ctrl.expectOne('/x').flush('boom', { status: 500, statusText: 'Server Error' });
    expect(chargement.actif()).toBe(false);
    expect(notif.notifications()).toHaveLength(0); // 500 : géré par la page
  });

  it('signale le hors ligne (statut 0)', () => {
    http.get('/x').subscribe({ error: () => undefined });
    ctrl.expectOne('/x').error(new ProgressEvent('error'), { status: 0 });
    expect(notif.notifications()[0].message).toContain('Hors ligne');
  });

  it('signale trop de requêtes (429) et laisse remonter l’erreur', () => {
    let statut: number | undefined;
    http.get('/x').subscribe({ error: (e) => (statut = e.status) });
    ctrl.expectOne('/x').flush('', { status: 429, statusText: 'Too Many Requests' });
    expect(notif.notifications()[0].message).toContain('trop de requêtes');
    expect(statut).toBe(429);
  });
});
