import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './bank-accounting.actions';
import {CashBookTransaction} from '@app/core/models';

export interface BankAccountingState {
  cashBookTransactions: CashBookTransaction[];
  isLoadingInfoUnits: boolean;
  isLoadingTransactions: boolean;
}

export const initialState: BankAccountingState = {
  cashBookTransactions: [],
  isLoadingInfoUnits: false,
  isLoadingTransactions: false
};

const bankAccountingReducer = createReducer(
  initialState,
  on(actions.loadInformationUnits, state => ({...state, isLoadingInfoUnits: true})),
  on(actions.loadInformationUnitsSuccess, (state, {infoUnitsIds}) => ({...state, infoUnitsIds, isLoadingInfoUnits: false})),
  on(actions.loadInformationUnitsFail, state => ({...state, isLoadingInfoUnits: false})),
  on(actions.createTransactionSuccess, (state, {cashBookTransactions}) => ({
    ...state,
    cashBookTransactions: state.cashBookTransactions.concat(cashBookTransactions),
    isLoadingTransactions: false
  })),
  on(actions.loadCashBookTransactions, state => ({...state, isLoadingTransactions: true})),
  on(actions.loadCashBookTransactionsSuccess, (state, {cashBookTransactions}) => ({
    ...state,
    cashBookTransactions,
    isLoadingTransactions: false
  })),
  on(actions.loadCashBookTransactionsFail, state => ({...state, isLoadingTransactions: false})),
);

export function reducer(state: BankAccountingState, action: Action) {
  return bankAccountingReducer(state, action);
}
