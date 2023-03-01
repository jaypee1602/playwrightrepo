import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, switchMap, withLatestFrom } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { BankAccountsApiService } from '@app/core/services/api/bank-accounts.api.service';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

import { RefObjectService } from '@app/core/services';
import { getRefObjectById } from '@app/core/entities';
import { TransactionsActions } from './transactions.actions';

@Injectable()
export class TransactionsEffects {
  loadTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.TransactionsLoad),
      switchMap(({ bankAccountIds, page, size, sortProperty, sortDirection, status, fromDate }) =>
        this.bankAccountsApiService
          .getTransactions(bankAccountIds, page, size, sortProperty, sortDirection, status, fromDate)
          .pipe(
            map(({ transactions, pageable }) =>
              TransactionsActions.TransactionsLoadSuccess({
                transactions,
                paging: pageable,
              }),
            ),
            catchError((error) => of(TransactionsActions.TransactionsLoadFail({ error }))),
          ),
      ),
    ),
  );

  loadTransactionsByRefObjectBankAccountIds$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TransactionsActions.TransactionsLoadByRefObjectBankAccountIds),
      switchMap(({ bankAccountIds, page, size, sortProperty, sortDirection, status, fromDate }) =>
        of({ bankAccountIds, page, size, sortProperty, sortDirection, status, fromDate }).pipe(
          withLatestFrom(
            this.store.select(getRefObjectById, {
              id: this.refObjectFacadeService.getLastStoredRefObjectId(),
            }),
          ),
          switchMap(([, data]: any) =>
            this.bankAccountsApiService
              .getTransactions(
                bankAccountIds || data?.bankAccountIds,
                page,
                size,
                sortProperty,
                sortDirection,
                status,
                fromDate,
              )
              .pipe(
                map(({ transactions, pageable }) =>
                  TransactionsActions.TransactionsLoadSuccess({
                    transactions,
                    paging: pageable,
                  }),
                ),
                catchError((error) => of(TransactionsActions.TransactionsLoadFail({ error }))),
              ),
          ),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private store: Store<State>,
    private refObjectFacadeService: RefObjectService,
    private bankAccountsApiService: BankAccountsApiService,
  ) {}
}
