import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, finalize, throwError } from 'rxjs';
import { ChargementService } from '../services/chargement.service';
import { NotificationService } from '../services/notification.service';

/**
 * Un seul contrôle pour tous les appels : chargement global, hors ligne (0) et 429.
 * Aucun jeton à ajouter : l'observatoire est public, l'API ne demande pas de connexion.
 * Les autres erreurs remontent à la page concernée.
 */
export const chargementInterceptor: HttpInterceptorFn = (req, next) => {
  const chargement = inject(ChargementService);
  const notif = inject(NotificationService);
  chargement.debut();
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 0) notif.erreur('Hors ligne : l\u2019API est injoignable.');
      if (err.status === 429)
        notif.erreur('Patientez : trop de requêtes, réessayez dans une minute.');
      return throwError(() => err); // la page gère le reste
    }),
    finalize(() => chargement.fin()), // même en cas d'erreur
  );
};
