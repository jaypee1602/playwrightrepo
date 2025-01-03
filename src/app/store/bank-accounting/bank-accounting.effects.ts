import { Injectable } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MAX_ELEMENTS_SIZE } from '@app/shared/constants';
import { State, TransactionStatus } from '@app/shared/models';
import { BankAccountsApiService, CashBookApiService } from '@app/shared/services/api';
import { RefObjectService, UtilsService } from '@app/shared/services/local';
import { FinApiService } from '@app/shared/services/local/fin-api.service';
import { EntityActions } from '@app/store/entities';
import { getRefObjectById } from '@app/store/entities/refObjects';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import * as actions from './bank-accounting.actions';

@Injectable()
export class BankAccountingEffects {
  loadTransactionsAfterTransactionAssignSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.TransactionAssignsActions.CreateTransactionAssignSuccess),
      switchMap(({ transactionStatus }) =>
        this.store
          .select(
            getRefObjectById({
              id: this.refObjectService.getLastStoredRefObjectId(),
            }),
          )
          .pipe(
            map((refObject) => ({
              transactionStatus,
              bankAccountIds: refObject.bankAccountIds,
              accountingBeginsAtDate: refObject.accountingBeginsAtDate,
            })),
          ),
      ),
      map(({ bankAccountIds, accountingBeginsAtDate, transactionStatus }) => {
        const { sortProperty, sortDirection } = this.getSortPropertyAndDirection();
        const { pageIndex, pageSize } = this.getPaginationProperties();
        return EntityActions.TransactionsActions.TransactionsLoad({
          sortDirection,
          sortProperty,
          bankAccountIds,
          fromDate: this.utilsService.dateToStringOfYearAndMonthAndDay(accountingBeginsAtDate),
          page: pageIndex,
          size: pageSize,
          status: transactionStatus,
        });
      }),
    ),
  );

  loadTransactionsAfterMatchingSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.MatchingsActions.CreateMatchingSuccess),
      switchMap(() =>
        this.store.select(
          getRefObjectById({
            id: this.refObjectService.getLastStoredRefObjectId(),
          }),
        ),
      ),
      map(({ bankAccountIds, accountingBeginsAtDate }) => {
        const { sortProperty, sortDirection } = this.getSortPropertyAndDirection();
        const { pageIndex, pageSize } = this.getPaginationProperties();

        return EntityActions.TransactionsActions.TransactionsLoad({
          bankAccountIds,
          sortProperty,
          sortDirection,
          fromDate: this.utilsService.dateToStringOfYearAndMonthAndDay(accountingBeginsAtDate),
          page: pageIndex,
          size: pageSize,
          status: TransactionStatus?.SYNCHRONIZED,
        });
      }),
    ),
  );

  loadTransactionsAfteDeleteMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.MatchingsActions.DeleteMatchingSuccess),
      switchMap(() =>
        this.store.select(
          getRefObjectById({
            id: this.refObjectService.getLastStoredRefObjectId(),
          }),
        ),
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
                error: errorData?.message ? errorData.message : errorData,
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
    private bankAccountsApiService: BankAccountsApiService,
    private cashBookApiService: CashBookApiService,
    private utilsService: UtilsService,
    private finApiService: FinApiService,
    private refObjectService: RefObjectService,
    private route: ActivatedRoute,
  ) {}

  private getSortPropertyAndDirection(): { sortProperty: string; sortDirection: string } {
    const sortProperty = this.route.snapshot.queryParams?.sort
      ? this.route.snapshot.queryParams?.sort?.split(',')?.[0]
      : 'valueDate';

    const sortDirection = this.route.snapshot.queryParams?.sort
      ? this.route.snapshot.queryParams?.sort?.split(',')?.[1]
      : 'desc';

    return { sortProperty, sortDirection };
  }

  private getPaginationProperties(): { pageIndex: number; pageSize: number } {
    const pageIndex = this.route.snapshot.queryParams?.page ? this.route.snapshot.queryParams?.page : 0;

    const pageSize = this.route.snapshot.queryParams?.sort ? this.route.snapshot.queryParams?.size : 20;

    return { pageIndex, pageSize };
  }
}
