import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ActionItem } from '@app/shared/models/actionItems.model';

@Injectable({
  providedIn: 'root',
})
export class ActionItemsApiService {
  constructor(private http: HttpClient) {}

  actionItemTriggerBankLogin(actionItemId: number) {
    return this.http.post(
      `${environment.api().actionItemsApi}/trigger-bank-login/${actionItemId}?redirectUrl=${
        window.location.href
      }`,
      {
        callbackUrlBasePath: environment.api().baseUrl,
      },
    );
  }

  getActionItems() {
    return this.http
      .get(`${environment.api().actionItemsApi}`)
      .pipe(map((data: { actionItems: ActionItem[] }) => data.actionItems));
  }
}
