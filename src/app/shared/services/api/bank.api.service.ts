import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BankApiService {
  constructor(private http: HttpClient) {}

  public importBank(): Observable<string> {
    return this.http
      .post(`${environment.api().banksApi}/import`, {
        callbackUrlBasePath: environment.api().baseUrl,
      })
      .pipe(map((data: { webFormUri: string }) => data.webFormUri));
  }

  public getBankData(id: number | string): Observable<any> {
    return this.http.get(`${environment.api().banksApi}/callback/${id}`);
  }

  public refreshBankConnections(id: number): Observable<any> {
    return this.http.post(`${environment.api().banksApi}/connection/update/${id}`, {
      callbackUrlBasePath: environment.api().baseUrl,
    });
  }

  public refreshAllBanksConnections(): Observable<any> {
    return this.http.post(`${environment.api().banksApi}/connection/update-all`, {
      callbackUrlBasePath: environment.api().baseUrl,
    });
  }
}
