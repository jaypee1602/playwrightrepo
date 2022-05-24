import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';

import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PaymentInstanceService {
  constructor(private http: HttpClient) {}

  public getPaymentInstancesByInformationUnitId(infoUnitId: number) {
    const httpParams = new HttpParams().set('informationUnitId', infoUnitId);
    const httpOptions = { params: httpParams };
    return this.http
      .get(environment.api().paymentInstanceAPI, httpOptions)
      .pipe(map((data: { paymentInstances: any }) => data.paymentInstances));
  }

  public getPaymentInstancesByRefObjectId(refObjectId: number, status?: string) {
    let httpParams = new HttpParams();
    httpParams = httpParams.append('refObjectId', refObjectId);
    if (status) {
      httpParams = httpParams.append('status', status);
    }
    const httpOptions = { params: httpParams };
    return this.http
      .get(environment.api().paymentInstanceAPI, httpOptions)
      .pipe(map((data: { paymentInstances: any }) => data.paymentInstances));
  }

  public deletePaymentInstancesById(paymentInstanceId: number) {
    return this.http.delete(`${environment.api().paymentInstanceAPI}/${paymentInstanceId}`);
  }

  public deletePaymentInstanceJournalEntry(paymentInstanceId: number, journalEntryId: number) {
    return this.http.delete(
      `${environment.api().paymentInstanceAPI}/${paymentInstanceId}/journalEntries/${journalEntryId}`,
    );
  }

  public createScheduledPaymentInstance(paymentInstaces: any[]) {
    return this.http
      .post(`${environment.api().paymentInstanceAPI}/scheduled`, { ...paymentInstaces })
      .pipe(map((data: any) => data.paymentInstances));
  }

  public createRegularPaymentInstance(informationUnitId: number, journalEntries) {
    return this.http.post(`${environment.api().paymentInstanceAPI}/regular`, {
      informationUnitId,
      journalEntries,
    });
  }

  public updatePaymentInstance(paymentInstanceId: number, journalEntries) {
    return this.http.put(`${environment.api().paymentInstanceAPI}/${paymentInstanceId}`, {
      ...journalEntries,
    });
  }

  public approvePaymentInstance(paymentInstanceIds: number[]) {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http.put(`${environment.api().paymentInstanceAPI}/approve/?${params}`, {});
  }

  public validatePaymentInstance(paymentInstanceIds: number[]) {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http.put(`${environment.api().paymentInstanceAPI}/validate/?${params}`, {});
  }

  public revokePaymentInstanceValidation(paymentInstanceIds: number[]) {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http.delete(`${environment.api().paymentInstanceAPI}/validate/?${params}`, {});
  }
}
