import { AccountAmountsCalculation } from '@app/shared/models';
import { DashboardSidebarWidgetInfo } from '@app/shared/models/dashboard.model';
import { Action, createReducer, on } from '@ngrx/store';
import * as actions from './dashboard.actions';

export interface DashboardState {
  totalAmountAccounts?: {
    refObjectId: number;
    accountAmountsCalculation: AccountAmountsCalculation;
  }[];
  dashboardSidebarInfo?: DashboardSidebarWidgetInfo;
}

export const initialState: DashboardState = {
  totalAmountAccounts: [],
  dashboardSidebarInfo: null,
};

const dashboardReducer = createReducer(
  initialState,
  on(actions.BatchTotalAmountAccountsSuccess, (state, { totalAmountAccounts }) => ({
    ...state,
    totalAmountAccounts,
  })),
  on(actions.FetchDashboardSidebarInfoSuccess, (state, { dashboardSidebarInfo }) => ({
    ...state,
    dashboardSidebarInfo,
  })),
);

export function reducer(state: DashboardState, action: Action): DashboardState {
  return dashboardReducer(state, action);
}
