import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {TransactionsActions} from './transactions.actions';


export interface TransactionsState extends EntityState<any> {
  isLoading: boolean;
};
export const adapter: EntityAdapter<any> = createEntityAdapter<any>();
export const initialState: TransactionsState = adapter.getInitialState({
  isLoading: false
});

const reducer = createReducer(
  initialState,
  on(TransactionsActions.TransactionsLoad, (state) => ({...state, isLoading: true})),
  on(TransactionsActions.TransactionsLoadSuccess, (state, {payments}) =>
    adapter.upsertMany(payments, {...state, isLoading: false})
  ),
  on(TransactionsActions.TransactionsLoadFail, (state) => ({...state, isLoading: false}))
);

export function TransactionsReducer(state: TransactionsState, action: Action) {
  return reducer(state, action);
}

export const TransactionsSelectors = adapter.getSelectors();
