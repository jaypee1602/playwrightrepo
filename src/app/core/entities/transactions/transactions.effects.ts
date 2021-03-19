import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import { TransactionsActions } from './transactions.actions';

@Injectable()
export class TransactionsEffects {
  loadTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.TransactionsLoad),
      switchMap(({ paymentId, page, size }) =>
        this.apiService.getTransactions(paymentId, page, size),
      ),
      map(({ transactions, page }) =>
        TransactionsActions.TransactionsLoadSuccess({
          transactions,
          paging: page,
        }),
      ),
      catchError((error) =>
        of(TransactionsActions.TransactionsLoadFail({ error })),
      ),
    ),
  );

  constructor(private actions$: Actions, private apiService: ApiService) {}
}
