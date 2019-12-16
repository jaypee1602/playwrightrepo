import { Action, createReducer, on } from '@ngrx/store';
import * as actions from './payments.actions';
import { Bank } from '@app/core/models';

export interface PaymentsState {
  isSearchingBanks: boolean;
  errorMessage: any;
  banks: Bank[];
}

export const initialState: PaymentsState = {
  isSearchingBanks: false,
  errorMessage: null,
  banks: [],
};

const paymentsReducer = createReducer(
  initialState,
  on(actions.searchBanks, state => ({ ...state, errorMessage: null, banks: [], isSearchingBanks: true })),
  on(actions.clearSearch, state => ({ ...state, isSearchingBanks: false })),
  on(actions.searchBanksSuccess, (state, { banks }) => ({ ...state, banks, isSearchingBanks: false })),
  on(actions.searchBanksError, (state, { error }) => ({ ...state, errorMessage: error, isSearchingBanks: false })),
);

export function reducer(state: PaymentsState, action: Action) {
  return paymentsReducer(state, action);
}
