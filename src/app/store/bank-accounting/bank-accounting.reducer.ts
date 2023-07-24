import { Action, createReducer, on } from '@ngrx/store';
import { CashBookTransaction, Payment, Transaction } from '@app/shared/models';
import * as actions from './bank-accounting.actions';

export interface BankAccountingState {
  cashBookTransactions: CashBookTransaction[];
  isLoadingTransactions: boolean;
  isLoadingPayments: boolean;
  paymentsList: Payment[];
  isLoadingBankData: boolean;
  assignedTransaction: Transaction;
  isLoadingAssignedTransaction: boolean;
  isLoadingPaymentProcess: boolean;
}

export const initialState: BankAccountingState = {
  cashBookTransactions: [],
  isLoadingTransactions: false,
  isLoadingPayments: false,
  paymentsList: [],
  isLoadingBankData: false,
  assignedTransaction: null,
  isLoadingAssignedTransaction: false,
  isLoadingPaymentProcess: false,
};

const bankAccountingReducer = createReducer(
  initialState,
  on(actions.getPayments, (state) => ({ ...state, isLoadingPayments: true })),
  on(actions.getPaymentsSuccess, (state, { payments }) => ({
    ...state,
    paymentsList: payments,
    isLoadingPayments: false,
  })),
  on(actions.getPaymentsFail, (state) => ({
    ...state,
    isLoadingPayments: false,
  })),
  on(actions.createPayment, (state) => ({
    ...state,
    isLoadingPaymentProcess: true,
  })),
  on(actions.createPaymentSuccess, (state) => ({
    ...state,
    isLoadingPaymentProcess: false,
  })),
  on(actions.createPaymentFail, (state) => ({
    ...state,
    isLoadingPaymentProcess: false,
  })),
  on(actions.createTransactionSuccess, (state, { cashBookTransaction }) => ({
    ...state,
    cashBookTransactions: state.cashBookTransactions.concat([cashBookTransaction]),
    isLoadingTransactions: false,
  })),
  on(actions.loadCashBookTransactions, (state) => ({
    ...state,
    isLoadingTransactions: true,
  })),
  on(actions.loadCashBookTransactionsSuccess, (state, { cashBookTransactions }) => ({
    ...state,
    cashBookTransactions,
    isLoadingTransactions: false,
  })),
  on(actions.loadCashBookTransactionsFail, actions.createPaymentFail, (state) => ({
    ...state,
    isLoadingTransactions: false,
  })),
  on(actions.loadBankData, (state) => ({ ...state, isLoadingBankData: true })),
  on(actions.loadBankDataSuccess, actions.loadBankDataFail, (state) => ({
    ...state,
    isLoadingBankData: false,
  })),
  on(actions.loadAssignedTransaction, (state) => ({ ...state, isLoadingAssignedTransaction: true })),
  on(actions.loadAssignedTransactionSuccess, (state, { assignedTransaction }) => ({
    ...state,
    isLoadingAssignedTransaction: false,
    assignedTransaction: { ...assignedTransaction },
  })),
  on(actions.loadAssignedTransactionFail, (state) => ({
    ...state,
    isLoadingAssignedTransaction: false,
  })),
);

export function reducer(state: BankAccountingState, action: Action): BankAccountingState {
  return bankAccountingReducer(state, action);
}
