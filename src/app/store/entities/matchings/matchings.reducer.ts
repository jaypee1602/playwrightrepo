import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { Matching, Transaction } from '@app/shared/models';
import * as actions from './matchings.actions';

export interface MatchingsState extends EntityState<Matching> {
  isLoading: boolean;
  matchingTransactions: Transaction[];
  isLoadingMatchingTransactions: boolean;
}
export const adapter: EntityAdapter<Matching> = createEntityAdapter<Matching>({});
export const initialState: MatchingsState = adapter.getInitialState({
  isLoading: false,
  matchingTransactions: [],
  isLoadingMatchingTransactions: false,
});

const reducer = createReducer(
  initialState,
  on(actions.LoadMatchings, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(actions.LoadMatchingsSuccess, (state, { matchings }) =>
    adapter.upsertMany(matchings, { ...state, isLoading: false }),
  ),
  on(actions.LoadMatchingsFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(actions.CreateMatchingSuccess, (state, { matching }) => adapter.upsertOne(matching, { ...state })),
  on(actions.DeleteMatchingSuccess, (state, { id }) => adapter.removeOne(id, { ...state })),
  on(actions.loadMatchingTransactions, (state) => ({ ...state, isLoadingMatchingTransactions: true })),
  on(actions.loadMatchingTransactionsSuccess, (state, { transactions }) => ({
    ...state,
    matchingTransactions: transactions,
    isLoadingMatchingTransactions: false,
  })),
  on(actions.loadMatchingTransactionsFail, (state) => ({
    ...state,
    isLoadingMatchingTransactions: false,
  })),
  on(actions.ClearMatchingsState, () => ({
    ...initialState,
  })),
);

export function MatchingsReducer(state: MatchingsState, action: Action): MatchingsState {
  return reducer(state, action);
}

export const MatchingsSelectors = adapter.getSelectors();
