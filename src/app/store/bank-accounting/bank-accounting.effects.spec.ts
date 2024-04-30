import { TranslateModule } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Action, StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { HttpErrorResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FinApiService } from '@app/shared/services/local/fin-api.service';
import { WINDOW } from '@app/shared/services/local/window.service';
import { CashBookApiService, BankApiService } from '@app/shared/services/api';
import { ApolloTestingModule } from 'apollo-angular/testing';
import { BankAccountingEffects } from './bank-accounting.effects';
import {
  createTransaction,
  createTransactionSuccess,
  createTransactionFail,
  loadCashBookTransactions,
  loadCashBookTransactionsSuccess,
  loadCashBookTransactionsFail,
} from './bank-accounting.actions';

describe('BankAccountingEffects', () => {
  let cashBookApiService: CashBookApiService;
  let actions$: Observable<Action>;
  let effects: BankAccountingEffects;

  const cashBookTransaction = {
    bookingText: 'text',
    amount: 100,
    valueDate: '2018-01-02',
  };
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        BankAccountingEffects,
        {
          provide: CashBookApiService,
          useValue: {
            createCashBookTransaction: jest.fn(),
            getCashBookTransactions: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
        BankApiService,
        FinApiService,
        { provide: WINDOW, useValue: {} },
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        HttpClientTestingModule,
        ApolloTestingModule,
        RouterTestingModule,
        TranslateModule.forRoot(),
      ],
    });

    cashBookApiService = TestBed.inject(CashBookApiService);
    effects = TestBed.inject(BankAccountingEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('createTransaction', () => {
    it('should return an createTransactionSuccess action, with cash-book transactions, on success', () => {
      const action = createTransaction({ cashBookTransaction, cashBookId: 1 });
      const outcome = createTransactionSuccess({
        cashBookTransaction,
      });

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: cashBookTransaction });
      const expected = cold('--b', { b: outcome });
      cashBookApiService.createCashBookTransaction = jest.fn(() => response);

      expect(effects.createTransaction$).toBeObservable(expected);
    });

    it('should return an createTransactionFail action, with an error, on failure', () => {
      const action = createTransaction({ cashBookTransaction, cashBookId: 1 });
      const outcome = createTransactionFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      cashBookApiService.createCashBookTransaction = jest.fn(() => response);

      expect(effects.createTransaction$).toBeObservable(expected);
    });
  });

  describe('loadCashBookTransactions', () => {
    it('should return an loadCashBookTransactionsSuccess action, with cash-book transactions, on success', () => {
      const action = loadCashBookTransactions({ cashBookId: 1 });
      const outcome = loadCashBookTransactionsSuccess({
        cashBookTransactions: [cashBookTransaction],
      });

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: [cashBookTransaction] });
      const expected = cold('--b', { b: outcome });
      cashBookApiService.getCashBookTransactions = jest.fn(() => response);

      expect(effects.loadCashBookTransactions$).toBeObservable(expected);
    });

    it('should return an loadCashBookTransactionsFail action, with an error, on failure', () => {
      const action = loadCashBookTransactions({ cashBookId: 1 });
      const outcome = loadCashBookTransactionsFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      cashBookApiService.getCashBookTransactions = jest.fn(() => response);

      expect(effects.loadCashBookTransactions$).toBeObservable(expected);
    });
  });
});
