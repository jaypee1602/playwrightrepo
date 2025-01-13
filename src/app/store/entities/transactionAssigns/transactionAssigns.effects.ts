import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { GeneralApiService, BankAccountsApiService } from '@app/shared/services/api';
import { TransactionAssign } from '@app/shared/models';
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
      switchMap(({ createTransactionAssign, transactionStatus }) =>
        this.bankAccountsApiService.createTransactionAssign(createTransactionAssign).pipe(
          map((transactionAssign) =>
            actions.CreateTransactionAssignSuccess({ transactionAssign, transactionStatus }),
          ),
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
    private apiService: GeneralApiService,
    private bankAccountsApiService: BankAccountsApiService,
  ) {}
}
