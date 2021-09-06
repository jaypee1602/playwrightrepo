import { Action, createReducer, on } from '@ngrx/store';
import { Bank } from '@app/core/models';
import * as actions from './payments.actions';

export interface PaymentsState {
  isSearchingBanks: boolean;
  errorMessage: Error | string;
  banks: Bank[];
  isLoadingBankData: boolean;
  isLoadingRefreshConnection: boolean;
}

export const initialState: PaymentsState = {
  isSearchingBanks: false,
  errorMessage: null,
  banks: [],
  isLoadingBankData: false,
  isLoadingRefreshConnection: false,
};

const paymentsReducer = createReducer(
  initialState,
  on(actions.SearchBanks, (state) => ({
    ...state,
    errorMessage: null,
    banks: [],
    isSearchingBanks: true,
  })),
  on(actions.ClearSearch, (state) => ({ ...state, isSearchingBanks: false })),
  on(actions.SearchBanksSuccess, (state, { banks }) => ({
    ...state,
    banks,
    isSearchingBanks: false,
  })),
  on(actions.SearchBanksFail, (state, { error }) => ({
    ...state,
    errorMessage: error,
    isSearchingBanks: false,
  })),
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
);

export function reducer(state: PaymentsState, action: Action): PaymentsState {
  return paymentsReducer(state, action);
}
