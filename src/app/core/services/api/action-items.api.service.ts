import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ActionItemsApiService {
  constructor(private http: HttpClient) {}

  actionItemTriggerBankLogin(actionItemId: number) {
    return this.http.post(`${environment.api().actionItemsApi}/trigger-bank-login/${actionItemId}`, {
      callbackUrlBasePath: environment.api().baseUrl,
    });
  }

  getActionItems() {
    return this.http
      .get(`${environment.api().actionItemsApi}`)
      .pipe(map((data: { actionItems: any }) => data.actionItems));
  }
}
