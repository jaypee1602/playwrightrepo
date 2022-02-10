import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { ApiService, StoreService, UtilsService } from '@app/core/services';
import { of } from 'rxjs';
import { EntityActions, getRefObjectById } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { STORED_CALLBACK_UUID_KEY, STORED_REFOBJECT_KEY } from '@app/constants/store.constants';
import * as actions from './bank-accounting.actions';

@Injectable()
export class BankAccountingEffects {
  loadInfoUnitsAfterActions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        EntityActions.MatchingsActions.CreateMatchingSuccess,
        EntityActions.MatchingsActions.DeleteMatchingSuccess,
      ),
      map(() => EntityActions.InfoUnitsActions.loadInfoUnits()),
    ),
  );

  loadTransactionsAfterActions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(
        EntityActions.MatchingsActions.CreateMatchingSuccess,
        EntityActions.MatchingsActions.DeleteMatchingSuccess,
        EntityActions.TransactionAssignsActions.CreateTransactionAssignSuccess,
      ),
      switchMap(() =>
        this.store.select(getRefObjectById, {
          id: +this.storeService.getPersisted(STORED_REFOBJECT_KEY),
        }),
      ),
      map(({ bankAccountIds }) =>
        EntityActions.TransactionsActions.TransactionsLoad({ bankAccountIds, page: 0, size: 20 }),
      ),
    ),
  );

  createTransaction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.createTransaction),
      switchMap(({ cashBookTransaction, cashBookId }) =>
        this.apiService.createCashBookTransaction(cashBookTransaction, cashBookId).pipe(
          map((createdCashBookTransaction) =>
            actions.createTransactionSuccess({ cashBookTransaction: createdCashBookTransaction }),
          ),
          catchError((error) => of(actions.createTransactionFail({ error }))),
        ),
      ),
    ),
  );

  loadCashBookTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadCashBookTransactions),
      switchMap(({ cashBookId }) =>
        this.apiService.getCashBookTransactions(cashBookId).pipe(
          map((cashBookTransactions) => actions.loadCashBookTransactionsSuccess({ cashBookTransactions })),
          catchError((error) => of(actions.loadCashBookTransactionsFail({ error }))),
        ),
      ),
    ),
  );

  createPayment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.createPayment),
      switchMap(({ finApiBankAccountId, positions }) =>
        this.apiService.createPayment(finApiBankAccountId, positions).pipe(
          map(() => actions.createPaymentSuccess()),
          catchError((errorData) => {
            if (errorData && errorData.status === 418) {
              this.utilsService.handleTeapotError(errorData.error);
            }
            return of(
              actions.createPaymentFail({
                error: errorData && errorData.message ? errorData.message : errorData,
              }),
            );
          }),
        ),
      ),
    ),
  );

  loadBankData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadBankData),
      mergeMap(({ id }) =>
        this.apiService.getBankData(id).pipe(
          map(() => actions.loadBankDataSuccess()),
          catchError((errorData) =>
            of(
              actions.loadBankDataFail({
                error: errorData && errorData.message ? errorData.message : errorData,
              }),
            ),
          ),
        ),
      ),
      tap(() => this.storeService.removePersisted(STORED_CALLBACK_UUID_KEY)),
    ),
  );

  getPayments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.getPayments),
      switchMap(() =>
        this.apiService.getPayments().pipe(
          map((payments) => actions.getPaymentsSuccess({ payments })),
          catchError((error) => of(actions.getPaymentsFail({ error }))),
        ),
      ),
    ),
  );

  getAssignedTransaction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadAssignedTransaction),
      switchMap(({ id }) =>
        this.apiService.getTransactionById(id).pipe(
          map((transaction) => actions.loadAssignedTransactionSuccess({ assignedTransaction: transaction })),
          catchError((error) => of(actions.loadAssignedTransactionFail({ error }))),
        ),
      ),
    ),
  );

  loadPaymentInstances$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadPaymentInstances),
      switchMap(({ refObjectId }) =>
        this.apiService.getPaymentInstances(refObjectId).pipe(
          map((paymentInstances) => actions.loadPaymentInstancesSuccess({ paymentInstances })),
          catchError((error) => of(actions.loadPaymentInstancesFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private apiService: ApiService,
    private utilsService: UtilsService,
    private storeService: StoreService,
  ) {}
}
