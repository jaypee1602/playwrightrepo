import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BusinessPerformanceApiService {
  constructor(private http: HttpClient) {}

  downloadBWAPDF(orgUnitId, year) {
    return this.http.get(
      `${environment.api().businessPerformanceAnalyticsApi}/${orgUnitId}/${year}/download`,
      {
        observe: 'response',
        responseType: 'blob',
      },
    );
  }
}
