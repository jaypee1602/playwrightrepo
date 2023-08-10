import { CashBook, generateMockCashBooks, generateMockCashBook } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { CashBooksReducer, initialState } from './cashBooks.reducer';
import { CashBooksActions } from './cashBooks.actions';

describe('CashBooks Reducer', () => {
  const cashBooks: CashBook[] = generateMockCashBooks();
  const cashBook: CashBook = generateMockCashBook();
  const updatedCashBook = {
    ...cashBook,
    name: 'name',
  };
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = CashBooksReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[CashBooks API] Load CashBooks', () => {
    it('should toggle isLoading in state', () => {
      const action = CashBooksActions.CashBooksLoad();
      const result = CashBooksReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });

  describe('[CashBooks API] Loaded CashBooks Successfully', () => {
    it('should load CashBooks to state', () => {
      const action = CashBooksActions.CashBooksLoadSuccess({ cashBooks });
      const result = CashBooksReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: cashBooks.reduce(
          (entityMap, cashBookItem) => ({
            ...entityMap,
            [cashBookItem.id]: cashBookItem,
          }),
          {},
        ),
        ids: cashBooks.map((user) => user.id),
        isLoading: false,
      });
    });
  });

  describe('[CashBooks API] Loaded CashBooks Failed', () => {
    it('should toggle isLoading in state on error', () => {
      const action = CashBooksActions.CashBooksLoadFail({ error });
      const result = CashBooksReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false,
      });
    });
  });

  describe('[CashBooks API] Create/Upsert CashBook Successfully', () => {
    it('should update CashBook in state', () => {
      const action = CashBooksActions.UpsertCashBookSuccess({
        cashBook: updatedCashBook,
      });

      const state = CashBooksReducer(initialState, CashBooksActions.UpsertCashBookSuccess({ cashBook }));
      expect(state).toEqual({
        ...initialState,
        entities: {
          [cashBook.id]: cashBook,
        },
        ids: [cashBook.id],
      });

      const result = CashBooksReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedCashBook.id]: updatedCashBook,
        },
        ids: [...state.ids],
      });
    });
  });
});
