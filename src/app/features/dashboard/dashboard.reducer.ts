import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './dashboard.actions';
import {AccountTotalsDescriptor} from '@app/core/models';

export interface DashboardState {
  totalAmountAccounts: {refObjectId: number, amountCalculations: AccountTotalsDescriptor[]}[];
}

export const initialState: DashboardState = {
  totalAmountAccounts: []
};

const dashboardReducer = createReducer(
  initialState,
  on(actions.BatchTotalAmountAccountsSuccess, (state, {totalAmountAccounts}) => ({...state, totalAmountAccounts})),
);

export function reducer(state: DashboardState, action: Action) {
  return dashboardReducer(state, action);
}
