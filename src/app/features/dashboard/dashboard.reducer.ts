import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './dashboard.actions';
import {AccountTotalsDescriptor, InformationUnit} from '@app/core/models';

export interface DashboardState {
  infoUnits: InformationUnit[];
  isLoadingInfoUnits: boolean;
  totalAmountAccounts: {refObjectId: number, amountCalculations: AccountTotalsDescriptor[]}[];
}

export const initialState: DashboardState = {
  infoUnits: [],
  isLoadingInfoUnits: false,
  totalAmountAccounts: []
};

const dashboardReducer = createReducer(
  initialState,
  on(actions.loadInformationUnits, state => ({...state, isLoadingInfoUnits: true})),
  on(actions.loadInformationUnitsSuccess, (state, {infoUnits}) => ({...state, infoUnits, isLoadingInfoUnits: false})),
  on(actions.loadInformationUnitsFail, state => ({...state, isLoadingInfoUnits: false})),
  on(actions.loadInformationUnitsFail, state => ({...state, isLoadingInfoUnits: false})),
  on(actions.BatchTotalAmountAccountsSuccess, (state, {totalAmountAccounts}) => ({...state, totalAmountAccounts})),
);

export function reducer(state: DashboardState, action: Action) {
  return dashboardReducer(state, action);
}
