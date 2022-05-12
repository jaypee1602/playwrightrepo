import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BankService {
  constructor(private http: HttpClient) {}

  public importBank(callbackUrlBasePath: string): Observable<string> {
    return this.http
      .post(`${environment.api().banksApi}/import`, {
        callbackUrlBasePath,
      })
      .pipe(map((data: { webFormUri: string }) => data.webFormUri));
  }
}
