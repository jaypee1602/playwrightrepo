import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ApiService} from '@app/core/services';
import {TransactionsActions} from './transactions.actions';

@Injectable()
export class TransactionsEffects {

  // transactions: any[] = [
  //   {
  //     id: 1,
  //     name: 'Transaction1',
  //     amount: '888',
  //     purpose: 'Invoice',
  //     bookingDate: '2019-08-28T03:35:28Z',
  //     paymentId: 1
  //   },
  //   {
  //     id: 2,
  //     name: 'Transaction2',
  //     amount: '999',
  //     purpose: 'Invoice',
  //     bookingDate: '2019-08-29T03:35:28Z',
  //     paymentId: 2
  //   },
  //   {
  //     id: 3,
  //     name: 'Transaction3',
  //     amount: '777',
  //     purpose: 'Invoice',
  //     bookingDate: '2019-08-30T03:35:28Z',
  //     paymentId: 3
  //   },
  // ];

  loadTransactions$ = createEffect(() => this.actions$.pipe(
    ofType(TransactionsActions.TransactionsLoad),
    switchMap(({paymentId}) => this.apiService.getTransactions(paymentId)),
    map(payments => TransactionsActions.TransactionsLoadSuccess({payments})),
    catchError(error => of(TransactionsActions.TransactionsLoadFail({error})))
  ));


  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}
