import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError, mergeMap, tap } from 'rxjs/operators';
import { ApiService, RefObjectService, StoreService, UtilsService } from '@app/core/services';
import { of } from 'rxjs';
import { EntityActions, getRefObjectById } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { STORED_CALLBACK_UUID_KEY } from '@app/constants/store.constants';
import { FinApiService } from '@app/shared/services/fin-api/fin-api.service';
import { CashBookApiService } from '@app/core/services/api/cash-book.api.service';
import { BankAccountsApiService } from '@app/core/services/api/bank-accounts.api.service';
import { TransactionStatus } from '@app/core/models';
import { MAX_ELEMENTS_SIZE } from '@app/constants';
import * as actions from './bank-accounting.actions';
import { BankService } from '../settings/payments/services/bank/bank.service';

@Injectable()
export class BankAccountingEffects {
  loadTransactionsAfterTransactionAssignSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.TransactionAssignsActions.CreateTransactionAssignSuccess),
      switchMap(() =>
        this.store.select(getRefObjectById, {
          id: this.refObjectService.getLastStoredRefObjectId(),
        }),
      ),
      map(({ bankAccountIds }) =>
        EntityActions.TransactionsActions.TransactionsLoad({ bankAccountIds, page: 0, size: 20 }),
      ),
    ),
  );

  loadTransactionsAfterMatchingSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.MatchingsActions.CreateMatchingSuccess),
      map(({ bankAccountIds }) =>
        EntityActions.TransactionsActions.TransactionsLoad({
          bankAccountIds,
          page: 0,
          size: 20,
          status: TransactionStatus?.SYNCHRONIZED,
        }),
      ),
    ),
  );

  loadTransactionsAfteDeleteMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.MatchingsActions.DeleteMatchingSuccess),
      switchMap(() =>
        this.store.select(getRefObjectById, {
          id: this.refObjectService.getLastStoredRefObjectId(),
        }),
      ),
      map(({ bankAccountIds }) =>
        EntityActions.TransactionsActions.TransactionsLoad({
          bankAccountIds,
          page: 0,
          size: MAX_ELEMENTS_SIZE,
          status: TransactionStatus?.MATCHED,
        }),
      ),
    ),
  );

  createTransaction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.createTransaction),
      switchMap(({ cashBookTransaction, cashBookId }) =>
        this.cashBookApiService.createCashBookTransaction(cashBookTransaction, cashBookId).pipe(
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
        this.cashBookApiService.getCashBookTransactions(cashBookId).pipe(
          map((cashBookTransactions) => actions.loadCashBookTransactionsSuccess({ cashBookTransactions })),
          catchError((error) => of(actions.loadCashBookTransactionsFail({ error }))),
        ),
      ),
    ),
  );

  createPayment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.createPayment),
      switchMap(({ callbackUrlBasePath, finApiBankAccountId, positions }) =>
        this.bankAccountsApiService.createPayment(callbackUrlBasePath, finApiBankAccountId, positions).pipe(
          map(({ url }) => actions.createPaymentSuccess({ webFormUri: url })),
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

  createPaymentSucces$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(actions.createPaymentSuccess),
        tap(({ webFormUri }) => {
          this.finApiService.redirectToWebForm(webFormUri);
        }),
      ),
    {
      dispatch: false,
    },
  );

  loadBankData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadBankData),
      mergeMap(({ id }) =>
        this.bankService.getBankData(id).pipe(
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
        this.bankAccountsApiService.getPayments().pipe(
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
        this.bankAccountsApiService.getTransactionById(id).pipe(
          map((transaction) => actions.loadAssignedTransactionSuccess({ assignedTransaction: transaction })),
          catchError((error) => of(actions.loadAssignedTransactionFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private apiService: ApiService,
    private bankAccountsApiService: BankAccountsApiService,
    private cashBookApiService: CashBookApiService,
    private utilsService: UtilsService,
    private storeService: StoreService,
    private bankService: BankService,
    private finApiService: FinApiService,
    private refObjectService: RefObjectService,
  ) {}
}
