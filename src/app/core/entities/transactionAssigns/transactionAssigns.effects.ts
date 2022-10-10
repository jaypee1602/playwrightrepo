import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import { TransactionAssign } from '@app/core/models';
import { BankAccountsApiService } from '@app/core/services/api/bank-accounts.api.service';
import * as actions from './transactionAssigns.actions';

@Injectable()
export class TransactionAssignsEffects {
  loadTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.LoadTransactionAssigns),
      switchMap(() =>
        this.bankAccountsApiService.getTransactionAssigns().pipe(
          map((transactionAssigns: TransactionAssign[]) =>
            actions.LoadTransactionAssignsSuccess({ transactionAssigns }),
          ),
          catchError((error) => of(actions.LoadTransactionAssignsFail({ error }))),
        ),
      ),
    ),
  );

  createTransactionAssign$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CreateTransactionAssign),
      switchMap(({ createTransactionAssign }) =>
        this.bankAccountsApiService.createTransactionAssign(createTransactionAssign).pipe(
          map((transactionAssign) => actions.CreateTransactionAssignSuccess({ transactionAssign })),
          catchError((error) => of(actions.CreateTransactionAssignFail({ error }))),
        ),
      ),
    ),
  );

  deleteTransaction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.DeleteTransactionAssign),
      mergeMap(({ id }) =>
        this.bankAccountsApiService.deleteTransactionAssign(id).pipe(
          map(() => actions.DeleteTransactionAssignSuccess({ id })),
          catchError((error) => of(actions.DeleteTransactionAssignFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private bankAccountsApiService: BankAccountsApiService,
  ) {}
}
