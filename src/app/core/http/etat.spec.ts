import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { Etat, avecEtat } from './etat';

describe('avecEtat', () => {
  it('émet chargement puis ok', () => {
    const etats: Etat<number>[] = [];
    avecEtat(of(42)).subscribe((e) => etats.push(e));
    expect(etats).toEqual([{ statut: 'chargement' }, { statut: 'ok', data: 42 }]);
  });

  it('émet chargement puis erreur, sans faire échouer le flux', () => {
    const erreur = new HttpErrorResponse({ status: 500 });
    const etats: Etat<number>[] = [];
    avecEtat(throwError(() => erreur)).subscribe((e) => etats.push(e));
    expect(etats).toEqual([{ statut: 'chargement' }, { statut: 'erreur', erreur }]);
  });
});
