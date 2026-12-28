import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { versParams } from '../http/params';
import { AnomaliesPage, TypeAnomalie } from '../models/oise.dto';

export interface FiltreAnomalies {
  type?: TypeAnomalie | '';
  region?: string;
}

@Injectable({ providedIn: 'root' })
export class QualiteApiService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/qualite/anomalies`;

  anomalies(page = 0, size = 20, filtre: FiltreAnomalies = {}) {
    return this.http.get<AnomaliesPage>(this.url, {
      params: versParams({ page, size, ...filtre }),
    });
  }
}
