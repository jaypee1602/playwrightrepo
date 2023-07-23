import { Action, createReducer, on } from '@ngrx/store';
import { AccountAmountsCalculation } from '@app/shared/models';
import * as actions from './dashboard.actions';

export interface DashboardState {
  totalAmountAccounts: {
    refObjectId: number;
    accountAmountsCalculation: AccountAmountsCalculation;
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
