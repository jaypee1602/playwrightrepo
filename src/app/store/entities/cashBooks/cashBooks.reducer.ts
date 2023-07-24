import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { CashBook } from '@app/shared/models';
import { CashBooksActions } from './cashBooks.actions';

export interface CashBooksState extends EntityState<CashBook> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<CashBook> = createEntityAdapter<CashBook>();
export const initialState: CashBooksState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(CashBooksActions.CashBooksLoad, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(CashBooksActions.CashBooksLoadSuccess, (state, { cashBooks }) =>
    adapter.upsertMany(cashBooks, { ...state, isLoading: false }),
  ),
  on(CashBooksActions.CashBooksLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(CashBooksActions.UpsertCashBookSuccess, (state, { cashBook }) =>
    adapter.upsertOne(cashBook, { ...state }),
  ),
);

export function CashBooksReducer(state: CashBooksState, action: Action): CashBooksState {
  return reducer(state, action);
}

export const CashBooksSelectors = adapter.getSelectors();
