import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CashBook, CashBookTransaction } from '@app/shared/models';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { LocalStoreService } from '@app/shared/services/local';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CashBookApiService {
  constructor(
    private http: HttpClient,
    private storeService: LocalStoreService,
  ) {}

  getCashBooks(): Observable<CashBook[]> {
    return this.http
      .get(environment.api().cashBooksApi)
      .pipe(map((data: { cashBooks: CashBook[] }) => data.cashBooks));
  }

  upsertCashBook(cashBook: CashBook): Observable<CashBook> {
    return cashBook.id ? this.updateCashBook(cashBook) : this.createCashBook(cashBook);
  }

  createCashBook(cashBook: CashBook): Observable<CashBook> {
    return this.http
      .post(environment.api().cashBooksApi, cashBook)
      .pipe(map((data: { cashBook: CashBook }) => data.cashBook));
  }

  updateCashBook(cashBook: CashBook): Observable<CashBook> {
    return this.http
      .put(`${environment.api().cashBooksApi}/${cashBook.id}`, cashBook)
      .pipe(map((data: { cashBook: CashBook }) => data.cashBook));
  }

  createCashBookTransaction(
    transaction: CashBookTransaction,
    cashBookId: number,
  ): Observable<CashBookTransaction> {
    return this.http
      .post(`${environment.api().cashBooksApi}/${cashBookId}/transactions`, transaction)
      .pipe(map((data: { transaction: CashBookTransaction }) => data.transaction));
  }

  getCashBookTransactions(cashBookId: number): Observable<CashBookTransaction[]> {
    return this.http
      .get(`${environment.api().cashBooksApi}/${cashBookId}/transactions`)
      .pipe(map((data: { transactions: CashBookTransaction[] }) => data.transactions));
  }
}
