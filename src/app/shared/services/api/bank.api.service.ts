import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { RefreshBankConnection } from '@app/shared/models';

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

  public refreshBankConnections(
    id: number,
    includeNewAccounts: boolean = false,
  ): Observable<RefreshBankConnection> {
    const suffix = includeNewAccounts ? '?forced=true' : '';
    return this.http.post<RefreshBankConnection>(
      `${environment.api().banksApi}/connection/update/${id}${suffix}`,
      {
        callbackUrlBasePath: environment.api().baseUrl,
      },
    );
  }

  public refreshAllBanksConnections(): Observable<RefreshBankConnection> {
    return this.http.post<RefreshBankConnection>(`${environment.api().banksApi}/connection/update-all`, {
      callbackUrlBasePath: environment.api().baseUrl,
    });
  }
}
