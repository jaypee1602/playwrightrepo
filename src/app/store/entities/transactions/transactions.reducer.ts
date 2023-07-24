import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { Paging, Transaction } from '@app/shared/models';
import { TransactionsActions } from './transactions.actions';

export interface TransactionsState extends EntityState<Transaction> {
  isLoading: boolean;
  paging: Paging;
}
export const adapter: EntityAdapter<Transaction> = createEntityAdapter<Transaction>();
export const initialState: TransactionsState = adapter.getInitialState({
  isLoading: false,
  paging: null,
});

const reducer = createReducer(
  initialState,
  on(
    TransactionsActions.TransactionsLoad,
    TransactionsActions.TransactionsLoadByRefObjectBankAccountIds,
    (state) => ({
      ...state,
      isLoading: true,
    }),
  ),
  on(TransactionsActions.TransactionsLoadSuccess, (state, { transactions, paging }) =>
    adapter.setAll(transactions, { ...state, isLoading: false, paging }),
  ),
  on(TransactionsActions.TransactionsLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(TransactionsActions.ClearTransactionsState, () => ({
    ...initialState,
  })),
);

export function TransactionsReducer(state: TransactionsState, action: Action): TransactionsState {
  return reducer(state, action);
}

export const TransactionsSelectors = adapter.getSelectors();
