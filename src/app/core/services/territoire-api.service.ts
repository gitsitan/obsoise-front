import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Territoire } from '../models/oise.dto';

@Injectable({ providedIn: 'root' })
export class TerritoireApiService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/territoires`;

  regions() {
    return this.http.get<Territoire[]>(`${this.url}/regions`);
  }

  cercles(regionCode: string) {
    return this.http.get<Territoire[]>(
      `${this.url}/regions/${encodeURIComponent(regionCode)}/cercles`,
    );
  }
}
