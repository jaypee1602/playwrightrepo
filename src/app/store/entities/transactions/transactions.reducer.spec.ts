import { Transaction, generateMockTransactions, Paging } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { TransactionsReducer, initialState } from './transactions.reducer';
import { TransactionsActions } from './transactions.actions';

describe('Transactions Reducer', () => {
  const bankAccountIds = [1];
  const transactions: Transaction[] = generateMockTransactions();
  const paging: Paging = {
    currentPageNumber: 1,
    hasPreviousPage: false,
    nextPageNumber: 2,
    pageSize: 10,
    totalElements: 100,
  };
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = TransactionsReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Transactions API] Load Transactions', () => {
    it('should toggle isLoading in state', () => {
      const action = TransactionsActions.TransactionsLoad({
        bankAccountIds,
        page: null,
        size: null,
      });
      const result = TransactionsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });

  describe('[Transactions API] Loaded Transactions Successfully', () => {
    it('should load transactions to state', () => {
      const action = TransactionsActions.TransactionsLoadSuccess({
        transactions,
        paging,
      });
      const result = TransactionsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: transactions.reduce(
          (entityMap, transaction) => ({
            ...entityMap,
            [transaction.id]: transaction,
          }),
          {},
        ),
        ids: transactions.map((user) => user.id),
        isLoading: false,
        paging,
      });
    });
  });

  describe('[Transactions API] Loaded Transactions Failed', () => {
    it('should toggle isLoading in state on error', () => {
      const action = TransactionsActions.TransactionsLoadFail({ error });
      const result = TransactionsReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false,
      });
    });
  });
});
