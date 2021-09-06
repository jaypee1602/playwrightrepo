import { Action, createReducer, on } from '@ngrx/store';
import { AccountTotalsDescriptor } from '@app/core/models';
import * as actions from './dashboard.actions';

export interface DashboardState {
  totalAmountAccounts: {
    refObjectId: number;
    amountCalculations: AccountTotalsDescriptor[];
  }[];
}

export const initialState: DashboardState = {
  totalAmountAccounts: [],
};

const dashboardReducer = createReducer(
  initialState,
  on(actions.BatchTotalAmountAccountsSuccess, (state, { totalAmountAccounts }) => ({
    ...state,
    totalAmountAccounts,
  })),
);

export function reducer(state: DashboardState, action: Action): DashboardState {
  return dashboardReducer(state, action);
}
