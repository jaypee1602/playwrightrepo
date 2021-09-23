import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError, mergeMap, tap, withLatestFrom } from 'rxjs/operators';
import { ApiService, StoreService, UtilsService } from '@app/core/services';
import { of } from 'rxjs';
import { EntityActions, getBankAccountIds } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as actions from './bank-accounting.actions';

// TODO: remove when actual payments would be available
// const PAYMENTS_MOCK = [
//   {
//     id: 1,
//     uuid: 'b6200898-d550-4685-a922-dcdb568a057a',
//     created: '2020-08-11T08:31:36Z',
//     updated: '2020-08-11T08:31:36Z',
//     finApiId: 1154340,
//     finApiBankAccount: {
//       accountNumber: '0002222222',
//       accountType: 'BANK_ACCOUNT',
//       availableFunds: null,
//       balance: -436.36,
//       bic: null,
//       bookingAccountId: 1154,
//       currency: 'EUR',
//       finApiId: 1154340,
//       iban: 'DE33700800850002222222',
//       id: 1,
//       name: 'XS2A-Testaccount',
//       new: true,
//       overdraft: null,
//       overdraftLimit: null,
//       refObjectId: 2,
//       subAccountNumber: null,
//       type: 'Checking',
//     },
//     type: 'MONEY_TRANSFER',
//     amount: 99.99,
//     orderCount: 1,
//     status: 'OPEN',
//     bankMessage: 'string',
//     requestDate: '2019-01-01 00:00:00.000',
//     executionDate: '2019-01-01 00:00:00.000',
//     submitted: true,
//     bookings: [],
//   },
//   {
//     id: 2,
//     uuid: 'b6200898-d550-4685-a922-dcdb568a057a',
//     updated: '2020-07-11T11:24:36Z',
//     created: '2020-07-11T11:24:36Z',
//     finApiId: 1154340,
//     finApiBankAccount: {
//       accountNumber: '0002222222',
//       accountType: 'BANK_ACCOUNT',
//       availableFunds: null,
//       balance: -436.36,
//       bic: null,
//       bookingAccountId: 1154,
//       currency: 'EUR',
//       finApiId: 1154340,
//       iban: 'DE33700800850002222222',
//       id: 2,
//       name: 'XS2A-Testaccount',
//       new: true,
//       overdraft: null,
//       overdraftLimit: null,
//       refObjectId: 3,
//       subAccountNumber: null,
//       type: 'Checking',
//     },
//     type: 'DIRECT_DEBIT',
//     amount: 221,
//     orderCount: 1,
//     status: 'OPEN',
//     bankMessage: 'string',
//     requestDate: '2019-08-04 00:00:00.000',
//     executionDate: '2019-08-05 00:00:00.000',
//     submitted: false,
//     bookings: [],
//   },
//   {
//     id: 3,
//     uuid: 'b6200898-d550-4685-a922-dcdb568a057a',
//     created: '2020-08-09T11:24:36Z',
//     updated: '2020-08-09T11:24:36Z',
//     finApiId: 1154840,
//     finApiBankAccount: {
//       accountNumber: '0002222222',
//       accountType: 'BANK_ACCOUNT',
//       availableFunds: null,
//       balance: -700.87,
//       bic: null,
//       bookingAccountId: 1163,
//       currency: 'EUR',
//       finApiId: 1154840,
//       iban: 'DE33700800850002222222',
//       id: 3,
//       name: 'XS2A-Testaccount',
//       new: true,
//       overdraft: null,
//       overdraftLimit: null,
//       refObjectId: 4,
//       subAccountNumber: null,
//       type: 'Checking',
//     },
//     type: 'DIRECT_DEBIT',
//     amount: 740,
//     orderCount: 1,
//     status: 'COMPLETE',
//     bankMessage: 'string',
//     requestDate: '2019-08-08 12:23:00.000',
//     executionDate: '2019-08-08 12:24:00.000',
//     submitted: true,
//     bookings: [],
//   },
// ];
// END OF SECTION TO REMOVE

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
      withLatestFrom(this.store.select(getBankAccountIds)),
      map(([, bankAccountIds]) =>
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
      switchMap(({ finApiBankAccountId, payments }) =>
        this.apiService.createPayment(finApiBankAccountId, payments).pipe(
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
      tap(() => this.storeService.removePersisted('callbackUuid')),
    ),
  );

  getPayments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.getPayments),
      switchMap(() =>
        this.apiService.getPayments().pipe(
          // TODO: remove when actual payments would be available
          // map(() => PAYMENTS_MOCK),
          // END OF SECTION TO REMOVE
          map((payments) => actions.getPaymentsSuccess({ payments })),
          catchError((error) => of(actions.getPaymentsFail({ error }))),
        ),
      ),
    ),
  );

  loadMatchingTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadMatchingTransactions),
      switchMap(({ transactionIds }) =>
        this.apiService.getBatchTransactions(transactionIds).pipe(
          map((transactions) => actions.loadMatchingTransactionsSuccess({ transactions })),
          catchError((error) => of(actions.loadMatchingTransactionsFail({ error }))),
        ),
      ),
    ),
  );

  getAssignedTransaction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.getAssignedTransaction),
      switchMap(({ id }) =>
        this.apiService.getTransactionById(id).pipe(
          map((transaction) => actions.getAssignedTransactionSuccess({ assignedTransaction: transaction })),
          catchError((error) => of(actions.getAssignedTransactionFail({ error }))),
        ),
      ),
    ),
  );

  getAssignedJournalEntry$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.getAssignedJournalEntry),
      switchMap(({ id }) =>
        this.apiService.getJournalEntryById(id).pipe(
          map((journalEntry) =>
            actions.getAssignedJournalEntrySuccess({ assignedJournalEntry: journalEntry }),
          ),
          catchError((error) => of(actions.getAssignedJournalEntryFail({ error }))),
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
