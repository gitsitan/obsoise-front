import { HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, startWith } from 'rxjs';

/** État d'un écran qui charge des données : chargement, succès ou erreur. */
export type Etat<T> =
  | { statut: 'chargement' }
  | { statut: 'ok'; data: T }
  | { statut: 'erreur'; erreur: HttpErrorResponse };

export const CHARGEMENT: Etat<never> = { statut: 'chargement' };

/** Transforme une requête HTTP en flux d'états, sans jamais faire échouer le flux. */
export function avecEtat<T>(source: Observable<T>): Observable<Etat<T>> {
  return source.pipe(
    map((data): Etat<T> => ({ statut: 'ok', data })),
    catchError((erreur: HttpErrorResponse) => of<Etat<T>>({ statut: 'erreur', erreur })),
    startWith<Etat<T>>(CHARGEMENT),
  );
}
