import { Action, createReducer, on } from '@ngrx/store';
import * as actions from './payments.actions';

export interface PaymentsState {
  isSearchingBanks: boolean;
  errorMessage: Error | string;
  banks: any[];
  isLoadingBankData: boolean;
  isLoadingRefreshConnection: boolean;
  isLoadingRefreshAllConnection: boolean;
}

export const initialState: PaymentsState = {
  isSearchingBanks: false,
  errorMessage: null,
  banks: [],
  isLoadingBankData: false,
  isLoadingRefreshConnection: false,
  isLoadingRefreshAllConnection: false,
};

const paymentsReducer = createReducer(
  initialState,
  on(actions.LoadBankData, (state) => ({ ...state, isLoadingBankData: true })),
  on(actions.LoadBankDataSuccess, actions.LoadBankDataFail, (state) => ({
    ...state,
    isLoadingBankData: false,
  })),
  on(actions.RefreshBankConnection, (state) => ({
    ...state,
    isLoadingRefreshConnection: true,
  })),
  on(actions.RefreshBankConnectionSuccess, (state) => ({
    ...state,
    isLoadingRefreshConnection: false,
  })),
  on(actions.RefreshBankConnectionFail, (state) => ({
    ...state,
    isLoadingRefreshConnection: false,
  })),
  on(actions.RefreshAllBanksConnections, (state) => ({
    ...state,
    isLoadingRefreshAllConnection: true,
  })),
  on(actions.RefreshAllBanksConnectionsSuccess, (state) => ({
    ...state,
    isLoadingRefreshAllConnection: false,
  })),
  on(actions.RefreshAllBanksConnectionsFail, (state) => ({
    ...state,
    isLoadingRefreshAllConnection: false,
  })),
);

export function reducer(state: PaymentsState, action: Action): PaymentsState {
  return paymentsReducer(state, action);
}
