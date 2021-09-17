import { Action, createReducer, on } from '@ngrx/store';
import { CashBookTransaction, JournalEntry, Payment, Transaction } from '@app/core/models';
import * as actions from './bank-accounting.actions';

export interface BankAccountingState {
  cashBookTransactions: CashBookTransaction[];
  isLoadingTransactions: boolean;
  isLoadingPayments: boolean;
  paymentsList: Payment[];
  isLoadingBankData: boolean;
  matchingTransactions: Transaction[];
  isLoadingMatchingTransactions: boolean;
  assignedTransaction: Transaction;
  isLoadingAssignedTransaction: boolean;
  assignedJournalEntry: JournalEntry;
  isLoadingAssignedJournalEntry: boolean;
}

export const initialState: BankAccountingState = {
  cashBookTransactions: [],
  isLoadingTransactions: false,
  isLoadingPayments: false,
  paymentsList: [],
  isLoadingBankData: false,
  matchingTransactions: [],
  isLoadingMatchingTransactions: false,
  assignedTransaction: null,
  isLoadingAssignedTransaction: false,
  assignedJournalEntry: null,
  isLoadingAssignedJournalEntry: false,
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
  on(actions.loadCashBookTransactionsFail, (state) => ({
    ...state,
    isLoadingTransactions: false,
  })),
  on(actions.loadBankData, (state) => ({ ...state, isLoadingBankData: true })),
  on(actions.loadBankDataSuccess, actions.loadBankDataFail, (state) => ({
    ...state,
    isLoadingBankData: false,
  })),
  on(actions.loadMatchingTransactions, (state) => ({ ...state, isLoadingMatchingTransactions: true })),
  on(actions.loadMatchingTransactionsSuccess, (state, { transactions }) => ({
    ...state,
    matchingTransactions: transactions,
    isLoadingMatchingTransactions: false,
  })),
  on(actions.loadMatchingTransactionsFail, (state) => ({
    ...state,
    isLoadingMatchingTransactions: false,
  })),
  on(actions.getAssignedTransaction, (state) => ({ ...state, isLoadingAssignedTransaction: true })),
  on(actions.getAssignedTransactionSuccess, (state, { assignedTransaction }) => ({
    ...state,
    isLoadingAssignedTransaction: false,
    assignedTransaction: { ...assignedTransaction },
  })),
  on(actions.getAssignedTransactionFail, (state) => ({
    ...state,
    isLoadingAssignedTransaction: false,
  })),
  on(actions.getAssignedJournalEntry, (state) => ({ ...state, isLoadingAssignedJournalEntry: true })),
  on(actions.getAssignedJournalEntrySuccess, (state, { assignedJournalEntry }) => ({
    ...state,
    isLoadingAssignedJournalEntry: false,
    assignedJournalEntry: { ...assignedJournalEntry },
  })),
  on(actions.getAssignedJournalEntryFail, (state) => ({
    ...state,
    isLoadingAssignedJournalEntry: false,
  })),
);

export function reducer(state: BankAccountingState, action: Action): BankAccountingState {
  return bankAccountingReducer(state, action);
}
