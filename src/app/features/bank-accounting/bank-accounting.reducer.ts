import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './bank-accounting.actions';
import {CashBookTransaction, Payment} from '@app/core/models';

export interface BankAccountingState {
  cashBookTransactions: CashBookTransaction[];
  isLoadingInfoUnits: boolean;
  isLoadingTransactions: boolean;
  isLoadingPayments: boolean;
  paymentsList: Payment[];
  isLoadingBankData: boolean;
}

export const initialState: BankAccountingState = {
  cashBookTransactions: [],
  isLoadingInfoUnits: false,
  isLoadingTransactions: false,
  isLoadingPayments: false,
  paymentsList: [],
  isLoadingBankData: false
};

const bankAccountingReducer = createReducer(
  initialState,
  on(actions.getPayments, state => ({...state, isLoadingPayments: true})),
  on(actions.getPaymentsSuccess, (state, {payments}) => ({...state, paymentsList: payments, isLoadingPayments: false})),
  on(actions.getPaymentsFail, state => ({...state, isLoadingPayments: false})),
  on(actions.loadInformationUnits, state => ({...state, isLoadingInfoUnits: true})),
  on(actions.loadInformationUnitsSuccess, state => ({...state, isLoadingInfoUnits: false})),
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
  on(actions.loadBankData, state => ({ ...state, isLoadingBankData: true })),
  on(actions.loadBankDataSuccess, actions.loadBankDataFail, state => ({ ...state, isLoadingBankData: false })),
);

export function reducer(state: BankAccountingState, action: Action) {
  return bankAccountingReducer(state, action);
}
