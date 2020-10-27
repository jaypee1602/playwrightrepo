import { Action, createReducer, on } from '@ngrx/store';
import * as actions from './payments.actions';
import { Bank } from '@app/core/models';

export interface PaymentsState {
  isSearchingBanks: boolean;
  errorMessage: any;
  banks: Bank[];
  isLoadingBankData: boolean;
}

export const initialState: PaymentsState = {
  isSearchingBanks: false,
  errorMessage: null,
  banks: [],
  isLoadingBankData: false
};

const paymentsReducer = createReducer(
  initialState,
  on(actions.SearchBanks, state => ({ ...state, errorMessage: null, banks: [], isSearchingBanks: true })),
  on(actions.ClearSearch, state => ({ ...state, isSearchingBanks: false })),
  on(actions.SearchBanksSuccess, (state, { banks }) => ({ ...state, banks, isSearchingBanks: false })),
  on(actions.SearchBanksFail, (state, { error }) => ({ ...state, errorMessage: error, isSearchingBanks: false })),
  on(actions.LoadBankData, state => ({ ...state, isLoadingBankData: true })),
  on(actions.LoadBankDataSuccess, actions.LoadBankDataFail, state => ({ ...state, isLoadingBankData: false })),
);

export function reducer(state: PaymentsState, action: Action) {
  return paymentsReducer(state, action);
}
