import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { versParams } from '../http/params';
import {
  CollectiviteDetailDto,
  CollectiviteDto,
  PageResponse,
  TypeCollectivite,
} from '../models/oise.dto';

export interface FiltreCollectivites {
  region?: string;
  cercle?: string;
  type?: TypeCollectivite | '';
}

/** Le composant ne construit pas les URL : il demande, le service encapsule HTTP. */
@Injectable({ providedIn: 'root' })
export class CollectiviteApiService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/collectivites`;

  list(q = '', page = 0, size = 20, filtre: FiltreCollectivites = {}) {
    const params = versParams({ q, page, size, ...filtre });
    return this.http.get<PageResponse<CollectiviteDto>>(this.url, { params });
  }

  getById(id: number, annee?: number) {
    return this.http.get<CollectiviteDetailDto>(`${this.url}/${id}`, {
      params: versParams({ annee }),
    });
  }
}
