import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { Paging } from '@app/core/models';
import { TransactionsActions } from './transactions.actions';

export interface TransactionsState extends EntityState<any> {
  isLoading: boolean;
  paging: Paging;
}
export const adapter: EntityAdapter<any> = createEntityAdapter<any>();
export const initialState: TransactionsState = adapter.getInitialState({
  isLoading: false,
  paging: null,
});

const reducer = createReducer(
  initialState,
  on(TransactionsActions.TransactionsLoad, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(
    TransactionsActions.TransactionsLoadSuccess,
    (state, { transactions, paging }) =>
      adapter.setAll(transactions, { ...state, isLoading: false, paging }),
  ),
  on(TransactionsActions.TransactionsLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
);

export function TransactionsReducer(state: TransactionsState, action: Action) {
  return reducer(state, action);
}

export const TransactionsSelectors = adapter.getSelectors();
