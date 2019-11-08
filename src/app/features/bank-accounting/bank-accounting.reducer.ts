import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './bank-accounting.actions';
import {InformationUnit, CashBookTransaction} from '@app/core/models';

export interface BankAccountingState {
  infoUnitForPay: InformationUnit | null;
  cashBookTransactions: CashBookTransaction[];
  isLoadingInfoUnit: boolean;
  isLoadingTransactions: boolean;
}

export const initialState: BankAccountingState = {
  infoUnitForPay: null,
  cashBookTransactions: [],
  isLoadingInfoUnit: false,
  isLoadingTransactions: false
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.loadInformationUnit, state => ({...state, isLoadingInfoUnit: true})),
  on(actions.loadInformationUnitSuccess, (state, {infoUnitForPay}) => ({...state, infoUnitForPay, isLoadingInfoUnit: false})),
  on(actions.loadInformationUnitFail, state => ({...state, isLoadingInfoUnit: false})),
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
  return unifiedProcessViewReducer(state, action);
}
