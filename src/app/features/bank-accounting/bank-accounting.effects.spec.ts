import { TranslateModule } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { ApiService } from '@app/core/services';
import { Action, StoreModule } from '@ngrx/store';
import * as fromStore from '@app/core/store';
import { HttpErrorResponse } from '@angular/common/http';
import { BankAccountingEffects } from './bank-accounting.effects';
import {
  createMatching,
  createMatchingSuccess,
  createMatchingFail,
  createTransaction,
  createTransactionSuccess,
  createTransactionFail,
  loadCashBookTransactions,
  loadCashBookTransactionsSuccess,
  loadCashBookTransactionsFail,
} from './bank-accounting.actions';

describe('BankAccountingEffects', () => {
  let apiService: ApiService;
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
          provide: ApiService,
          useValue: {
            createMatching: jest.fn(),
            createCashBookTransaction: jest.fn(),
            getCashBookTransactions: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        TranslateModule.forRoot(),
      ],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(BankAccountingEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('createMatching', () => {
    it('should return an createMatchingSuccess action, on success', () => {
      const action = createMatching({
        informationUnitIds: [1, 2],
        transactionIds: [1],
      });
      const outcome = createMatchingSuccess();

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: true });
      const expected = cold('--b', { b: outcome });
      apiService.createMatching = jest.fn(() => response);

      expect(effects.createMatching$).toBeObservable(expected);
    });

    it('should return an createMatchingFail action, with an error, on failure', () => {
      const action = createMatching({
        informationUnitIds: [1, 2],
        transactionIds: [1],
      });
      const outcome = createMatchingFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.createMatching = jest.fn(() => response);

      expect(effects.createMatching$).toBeObservable(expected);
    });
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
      apiService.createCashBookTransaction = jest.fn(() => response);

      expect(effects.createTransaction$).toBeObservable(expected);
    });

    it('should return an createTransactionFail action, with an error, on failure', () => {
      const action = createTransaction({ cashBookTransaction, cashBookId: 1 });
      const outcome = createTransactionFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.createCashBookTransaction = jest.fn(() => response);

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
      apiService.getCashBookTransactions = jest.fn(() => response);

      expect(effects.loadCashBookTransactions$).toBeObservable(expected);
    });

    it('should return an loadCashBookTransactionsFail action, with an error, on failure', () => {
      const action = loadCashBookTransactions({ cashBookId: 1 });
      const outcome = loadCashBookTransactionsFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.getCashBookTransactions = jest.fn(() => response);

      expect(effects.loadCashBookTransactions$).toBeObservable(expected);
    });
  });
});
