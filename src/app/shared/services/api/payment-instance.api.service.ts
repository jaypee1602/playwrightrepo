import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  PaymentInstance,
  PaymentInstanceResponse,
  PaymentsTableFilter,
} from '@app/shared/models/payment.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { PageType, PaymentInstanceConnection } from '@app/shared/grapql/graphql-types';
import { PAYMENT_INSTANCES_QUERY } from '@app/shared/grapql/payment-instances.query';
import { InfoUnitStatusString } from '@app/shared/models';
import { Apollo, QueryRef } from 'apollo-angular';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PaymentInstanceApiService {
  private paymentInstanceRefForNotMatchedPage: QueryRef<{ paymentInstances: PaymentInstanceConnection }>;

  constructor(
    private http: HttpClient,
    private apollo: Apollo,
  ) {}

  public getPaymentInstances(): Observable<PaymentInstance[]> {
    return this.http
      .get(environment.api().paymentInstanceAPI)
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public getPaymentInstancesPagination(
    crudParams?: PaymentsTableFilter,
  ): Observable<PaymentInstanceResponse> {
    let httpParams = new HttpParams();

    if (crudParams.dueDateMonth) {
      httpParams = httpParams.append('dueDateMonth', crudParams.dueDateMonth);
    }

    if (crudParams.refObjectId) {
      httpParams = httpParams.append('refObjectId', crudParams.refObjectId);
    }
    if (crudParams.sortProperty && crudParams.sortDirection) {
      httpParams = httpParams.append('sort', `${crudParams.sortProperty},${crudParams.sortDirection}`);
    }
    if (Array.isArray(crudParams.status)) {
      crudParams.status.forEach((s) => {
        httpParams = httpParams.append('status', s);
      });
    } else if (crudParams.status) {
      httpParams = httpParams.append('status', crudParams.status);
    }
    httpParams = httpParams.append('page', crudParams.page ? crudParams.page : 0);
    httpParams = httpParams.append('size', crudParams.size ? crudParams.size : 10);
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

  public getPaymentInstancesByInformationUnitId(infoUnitId: number): Observable<PaymentInstance[]> {
    const httpParams = new HttpParams().set('informationUnitId', infoUnitId);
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
      .put(`${environment.api().paymentInstanceAPI}/approve/?${params}`, {})
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public validatePaymentInstance(paymentInstanceIds: number[]): Observable<PaymentInstance[]> {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http
      .put(`${environment.api().paymentInstanceAPI}/validate/?${params}`, {})
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public revokePaymentInstanceValidation(paymentInstanceIds: number[]): Observable<PaymentInstance[]> {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http
      .delete(`${environment.api().paymentInstanceAPI}/validate/?${params}`, {})
      .pipe(map((data: { paymentInstances: PaymentInstance[] }) => data.paymentInstances));
  }

  public revokePaymentInstanceApproval(paymentInstanceIds: number[]): Observable<PaymentInstance[]> {
    const params = paymentInstanceIds.map((id) => `ids=${id}`).join('&');
    return this.http
      .delete(`${environment.api().paymentInstanceAPI}/approve/?${params}`, {})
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

  public refetchPaymentInstancesForNotMatched(): void {
    this.paymentInstanceRefForNotMatchedPage?.fetchMore({
      variables: {
        offset: 0,
      },
    });
  }

  public getPaymentInstancesPaginationGraphql(
    unitId: number,
    cursor: string = null,
    pageType: PageType = PageType.Next,
  ): QueryRef<{ paymentInstances: PaymentInstanceConnection }> {
    this.paymentInstanceRefForNotMatchedPage = this.apollo.watchQuery<{
      paymentInstances: PaymentInstanceConnection;
    }>({
      query: PAYMENT_INSTANCES_QUERY,
      errorPolicy: 'ignore',
      useInitialLoading: true,
      variables: {
        offset: 0,
        input: {
          unitId,
          minStatus: InfoUnitStatusString.PAID,
          maxStatus: InfoUnitStatusString.PARTIALLY_MATCHED,
          pageContext: {
            pageSize: 20,
            cursor,
            pageType,
          },
        },
      },
    });

    return this.paymentInstanceRefForNotMatchedPage;
  }
}
