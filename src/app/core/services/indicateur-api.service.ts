import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { shareReplay } from 'rxjs';
import { environment } from '../../../environments/environment';
import { versParams } from '../http/params';
import { AnneeDisponible, IndicateurDef, IndicateurValeur, Niveau } from '../models/oise.dto';

export interface OptionsValeurs {
  niveau?: Niveau;
  region?: string;
  cercle?: string;
}

@Injectable({ providedIn: 'root' })
export class IndicateurApiService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/indicateurs`;

  private catalogue$ = this.http.get<IndicateurDef[]>(this.url).pipe(shareReplay(1));

  /**
   * Catalogue et seuils : les seuils d'appréciation viennent d'ici, jamais du code Angular.
   * Chargé une seule fois (le catalogue ne change pas pendant la visite).
   */
  catalogue() {
    return this.catalogue$;
  }

  annees() {
    return this.http.get<AnneeDisponible[]>(`${this.url}/annees`);
  }

  valeurs(code: string, annee?: number, options: OptionsValeurs = {}) {
    const params = versParams({ annee, ...options });
    return this.http.get<IndicateurValeur[]>(`${this.url}/${encodeURIComponent(code)}/valeurs`, {
      params,
    });
  }
}
