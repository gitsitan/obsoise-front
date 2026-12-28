import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { versParams } from '../http/params';
import { DashboardSummary } from '../models/oise.dto';

@Injectable({ providedIn: 'root' })
export class DashboardApiService {
  private http = inject(HttpClient);

  summary(annee?: number) {
    return this.http.get<DashboardSummary>(`${environment.apiUrl}/dashboard/summary`, {
      params: versParams({ annee }),
    });
  }
}
