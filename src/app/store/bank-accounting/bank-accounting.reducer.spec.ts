import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { reducer, initialState } from './bank-accounting.reducer';
import {
  createTransactionSuccess,
  loadCashBookTransactions,
  loadCashBookTransactionsSuccess,
  loadCashBookTransactionsFail,
} from './bank-accounting.actions';

describe('bankAccountingReducer Reducer', () => {
  const cashBookTransaction = {
    bookingText: 'text',
    amount: 100,
    valueDate: '2018-01-02',
  };
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[CashBook API] create CashBook Transaction success', () => {
    it('should toggle isLoadingTransactions in state, add cashBookTransactions to state', () => {
      const action = createTransactionSuccess({
        cashBookTransaction,
      });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        cashBookTransactions: initialState.cashBookTransactions.concat([cashBookTransaction]),
        isLoadingTransactions: false,
      });
    });
  });

  describe('[CashBook API] fetch CashBook Transaction', () => {
    it('should toggle isLoadingTransactions in state', () => {
      const action = loadCashBookTransactions({ cashBookId: 1 });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoadingTransactions: true,
      });
    });
  });

  describe('[CashBook API] fetch CashBook Transaction success', () => {
    it('should toggle isLoadingTransactions in state, add cashBookTransactions to state', () => {
      const action = loadCashBookTransactionsSuccess({
        cashBookTransactions: [cashBookTransaction],
      });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        cashBookTransactions: [cashBookTransaction],
        isLoadingTransactions: false,
      });
    });
  });

  describe('[CashBook API] fetch CashBook Transaction fail', () => {
    it('should toggle isLoadingTransactions in state on error', () => {
      const action = loadCashBookTransactionsFail({ error });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoadingTransactions: false,
      });
    });
  });
});
