import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { TransactionAssign } from '@app/shared/models';
import * as actions from './transactionAssigns.actions';

export interface TransactionAssignsState extends EntityState<TransactionAssign> {
  isLoading: boolean;
}
export const adapter: EntityAdapter<TransactionAssign> = createEntityAdapter<TransactionAssign>({});
export const initialState: TransactionAssignsState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(actions.LoadTransactionAssigns, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(actions.LoadTransactionAssignsSuccess, (state, { transactionAssigns }) =>
    adapter.upsertMany(transactionAssigns, { ...state, isLoading: false }),
  ),
  on(actions.LoadTransactionAssignsFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(actions.CreateTransactionAssignSuccess, (state, { transactionAssign }) =>
    adapter.upsertOne(transactionAssign, { ...state }),
  ),
  on(actions.DeleteTransactionAssignSuccess, (state, { id }) => adapter.removeOne(id, { ...state })),
);

export function TransactionAssignsReducer(
  state: TransactionAssignsState,
  action: Action,
): TransactionAssignsState {
  return reducer(state, action);
}

export const TransactionAssignsSelectors = adapter.getSelectors();
