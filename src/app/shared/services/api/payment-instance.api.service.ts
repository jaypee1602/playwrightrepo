import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  PaymentInstance,
  PaymentInstanceResponse,
  PaymentsTableFilter,
} from '@app/shared/models/payment.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PaymentInstanceApiService {
  constructor(private http: HttpClient) {}

  public getPaymentInstances(): Observable<PaymentInstance[]> {
    return this.http
      .get(environment.api().paymentInstanceAPI)
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public getPaymentInstancesPagination(
    crudParams?: PaymentsTableFilter,
  ): Observable<PaymentInstanceResponse> {
    let httpParams = new HttpParams();

    if (crudParams.piDueDateMonth) {
      httpParams = httpParams.append('dueDateMonth', crudParams.piDueDateMonth);
    }

    if (crudParams.piRefObjectId) {
      httpParams = httpParams.append('refObjectId', crudParams.piRefObjectId);
    }
    if (crudParams.piSortProperty && crudParams.piSortDirection) {
      httpParams = httpParams.append('sort', `${crudParams.piSortProperty},${crudParams.piSortDirection}`);
    }
    if (Array.isArray(crudParams.piStatus)) {
      crudParams.piStatus.forEach((s) => {
        httpParams = httpParams.append('status', s);
      });
    } else if (crudParams.piStatus) {
      httpParams = httpParams.append('status', crudParams.piStatus);
    }
    httpParams = httpParams.append('page', crudParams.piPage ? crudParams.piPage : 0);
    httpParams = httpParams.append('size', crudParams.piSize ? crudParams.piSize : 10);
    const httpOptions = { params: httpParams };
    return this.http.get(environment.api().paymentInstanceAPI, httpOptions);
  }

  public getPaymentsInstanceGroupDates(refObjectId: number, status: string | string[]): Observable<string[]> {
    let httpParams = new HttpParams();
    if (refObjectId) {
      httpParams = httpParams.append('refObjectId', refObjectId);
    }
    if (Array.isArray(status)) {
      status.forEach((s) => {
        httpParams = httpParams.append('status', s);
      });
    } else if (status) {
      httpParams = httpParams.append('status', status);
    }
    const httpOptions = { params: httpParams };
    return this.http
      .get(`${environment.api().paymentInstanceAPI}/distinct-due-dates`, httpOptions)
      .pipe(
        map((data: { distinctDueDates: string[] }) => data.distinctDueDates.sort((a, b) => (a > b ? 1 : -1))),
      );
  }

  public getPaymentInstancesByInformationUnitId(
    infoUnitId: number,
    status: string[],
  ): Observable<PaymentInstance[]> {
    let httpParams = new HttpParams();
    httpParams = httpParams.append('informationUnitId', infoUnitId);
    if (Array.isArray(status)) {
      status.forEach((s) => {
        httpParams = httpParams.append('status', s);
      });
    }
    const httpOptions = { params: httpParams };
    return this.http
      .get(environment.api().paymentInstanceAPI, httpOptions)
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public getPaymentInstancesByRefObjectId(
    refObjectId: number,
    status?: string | string[],
    date?: string,
  ): Observable<PaymentInstance[]> {
    let httpParams = new HttpParams();
    httpParams = httpParams.append('refObjectId', refObjectId);
    if (date) {
      httpParams = httpParams.append('dueDateMonth', date);
    }
    if (Array.isArray(status)) {
      status.forEach((s) => {
        httpParams = httpParams.append('status', s);
      });
    } else if (status) {
      httpParams = httpParams.append('status', status);
    }
    const httpOptions = { params: httpParams };
    return this.http
      .get(environment.api().paymentInstanceAPI, httpOptions)
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public deletePaymentInstancesById(paymentInstanceId: number): Observable<PaymentInstance> {
    return this.http.delete(`${environment.api().paymentInstanceAPI}/${paymentInstanceId}`);
  }

  public deletePaymentInstanceJournalEntry(
    paymentInstanceId: number,
    journalEntryId: number,
  ): Observable<{ paymentInstance?: PaymentInstance }> {
    return this.http.delete(
      `${environment.api().paymentInstanceAPI}/${paymentInstanceId}/journalEntries/${journalEntryId}`,
    );
  }

  public deleteScheduledPaymentInstances(
    paymentInstanceId: number[],
  ): Observable<{ paymentInstance?: PaymentInstance }> {
    return this.http.delete(`${environment.api().paymentInstanceAPI}`, {
      params: {
        paymentInstanceIds: paymentInstanceId,
      },
    });
  }

  public createScheduledPaymentInstance(paymentInstaces: PaymentInstance): Observable<PaymentInstance[]> {
    return this.http
      .post(`${environment.api().paymentInstanceAPI}/scheduled`, { ...paymentInstaces })
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public createRegularPaymentInstance(
    informationUnitId: number,
    journalEntries,
  ): Observable<PaymentInstance> {
    return this.http
      .post(`${environment.api().paymentInstanceAPI}/regular`, {
        informationUnitId,
        journalEntries,
      })
      .pipe(map((data: { paymentInstance: PaymentInstance }) => data.paymentInstance));
  }

  public updatePaymentInstance(paymentInstanceId: number, journalEntries): Observable<PaymentInstance> {
    return this.http
      .put(`${environment.api().paymentInstanceAPI}/${paymentInstanceId}`, {
        ...journalEntries,
      })
      .pipe(map((data: { paymentInstance: PaymentInstance }) => data.paymentInstance));
  }

  public approvePaymentInstance(paymentInstanceIds: number[]): Observable<PaymentInstance[]> {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http
      .put(`${environment.api().paymentInstanceAPI}/approve?${params}`, {})
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public validatePaymentInstance(paymentInstanceIds: number[]): Observable<PaymentInstance[]> {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http
      .put(`${environment.api().paymentInstanceAPI}/validate?${params}`, {})
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public revokePaymentInstanceValidation(paymentInstanceIds: number[]): Observable<PaymentInstance[]> {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http
      .delete(`${environment.api().paymentInstanceAPI}/validate?${params}`, {})
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public revokePaymentInstanceApproval(paymentInstanceIds: number[]): Observable<PaymentInstance[]> {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http
      .delete(`${environment.api().paymentInstanceAPI}/approve?${params}`, {})
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public payPaymentInstance(paymentInstanceId: number): Observable<PaymentInstance> {
    return this.http
      .put(`${environment.api().paymentInstanceAPI}/${paymentInstanceId}/pay`, {})
      .pipe(map((data: { paymentInstance: PaymentInstance }) => data.paymentInstance));
  }

  public notPayPaymentInstance(paymentInstanceId: number | string): Observable<PaymentInstance> {
    return this.http
      .delete(`${environment.api().paymentInstanceAPI}/${paymentInstanceId}/pay`, {})
      .pipe(map((data: { paymentInstance: PaymentInstance }) => data.paymentInstance));
  }
}
