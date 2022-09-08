import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { StoreService } from '@app/core/services';
import { Observable, zip } from 'rxjs';
import {
  BankAccount,
  CreatePayment,
  Paging,
  Payment,
  PaymentPositions,
  Transaction,
  TransactionAssign,
  TransactionAssignCreate,
} from '@app/core/models';
import { map } from 'rxjs/operators';
import { environment } from '../../../../environments/environment';

type DeleteResponse = { message: string; errors: string[] };
@Injectable({
  providedIn: 'root',
})
export class BankAccountsApiService {
  constructor(private http: HttpClient, private storeService: StoreService) {}

  getPaymentAccounts(): Observable<BankAccount[]> {
    return this.http
      .get(environment.api().bankAccountsApi)
      .pipe(map((data: { bankAccounts: BankAccount[] }) => data.bankAccounts));
  }

  updatePaymentAccount(
    id: number,
    aliasName: string,
    refObjectId: number,
    customOverdraftLimit: number,
  ): Observable<BankAccount> {
    return this.http
      .put(`${environment.api().bankAccountsApi}/${id}`, { aliasName, refObjectId, customOverdraftLimit })
      .pipe(map((data: { bankAccount: BankAccount }) => data.bankAccount));
  }

  getPaymentAccountsOfRefObject(refObjectId: number): Observable<BankAccount[]> {
    const params = new HttpParams().append('refObjectId', refObjectId);
    return this.http
      .get(environment.api().bankAccountsApi, { params })
      .pipe(map((data: { bankAccounts: BankAccount[] }) => data.bankAccounts));
  }

  updateBatchPaymentAccounts(payments: BankAccount[]): Observable<BankAccount[]> {
    const payments$ = payments.map((payment) => {
      const { id, aliasName, refObjectId, customOverdraftLimit } = payment;
      return this.updatePaymentAccount(id, aliasName, refObjectId, customOverdraftLimit);
    });
    return zip(...payments$);
  }

  getTransactions(
    bankAccountIds: string[] | number[],
    page?: number,
    size?: number,
    sortProperty?: string,
    sortDirection?: string,
    status?: number,
    fromDate?: string,
  ): Observable<{ transactions: Transaction[]; pageable: Paging }> {
    let httpParams = new HttpParams();
    if (page) {
      httpParams = httpParams.append('page', page.toString());
    }
    if (size) {
      httpParams = httpParams.append('size', size.toString());
    }
    if (sortProperty) {
      httpParams = httpParams.append('sort', `${sortProperty},${sortDirection}`);
    }
    if (status) {
      httpParams = httpParams.append('status', status.toString());
    }
    if (fromDate) {
      httpParams = httpParams.append('fromDate', fromDate);
    }
    if (bankAccountIds) {
      httpParams = httpParams.append('bankAccountIds', bankAccountIds.toString());
    }
    const httpOptions = { params: httpParams };
    return this.http.get<{ transactions: Transaction[]; pageable: Paging }>(
      `${environment.api().bankAccountsApi}/transactions`,
      httpOptions,
    );
  }

  getTransactionById(id: number): Observable<Transaction> {
    return this.http
      .get(`${environment.api().bankAccountsApi}/transactions/${id}`)
      .pipe(map((data: { transaction: Transaction }) => data.transaction));
  }

  getBatchTransactions(transactionsIds: number[]): Observable<Transaction[]> {
    const ids = transactionsIds.map((id) => this.getTransactionById(id));
    return zip(...ids);
  }

  createPayment(
    callbackUrlBasePath: string,
    finApiBankAccountId: number,
    positions: PaymentPositions[],
  ): Observable<CreatePayment> {
    return this.http
      .post(environment.api().paymentsApi, {
        callbackUrlBasePath,
        finApiBankAccountId,
        positions,
      })
      .pipe(map((data: { webForm: CreatePayment }) => data.webForm));
  }

  getPayments(finApiBankAccountId?: number): Observable<Payment[]> {
    let params = new HttpParams();
    if (finApiBankAccountId) {
      params = params.set('finApiBankAccountId', `${finApiBankAccountId}`);
    }
    return this.http
      .get(environment.api().paymentsApi, { params })
      .pipe(map((data: { payments: Payment[] }) => data.payments));
  }

  getTransactionAssigns(): Observable<TransactionAssign[]> {
    return this.http
      .get(environment.api().transactionAssignsApi)
      .pipe(map((data: { transactionAssigns: TransactionAssign[] }) => data.transactionAssigns));
  }

  createTransactionAssign(createTransactionAssign: TransactionAssignCreate): Observable<TransactionAssign> {
    return this.http
      .post(environment.api().transactionAssignsApi, createTransactionAssign)
      .pipe(map((data: { transactionAssign: TransactionAssign }) => data.transactionAssign));
  }

  deleteTransactionAssign(id: number): Observable<DeleteResponse> {
    return this.http.delete<DeleteResponse>(`${environment.api().transactionAssignsApi}/${id}`);
  }
}
