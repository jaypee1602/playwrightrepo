import { createFeatureSelector, createSelector } from '@ngrx/store';
import { BankAccountingState } from './bank-accounting.reducer';

export const getBankAccountingState = createFeatureSelector<BankAccountingState>('bankAccounting');

export const getCashBookTransactions = createSelector(
  getBankAccountingState,
  (state) => state.cashBookTransactions,
);

export const getCashBookTransactionsIsLoading = createSelector(
  getBankAccountingState,
  (state) => state.isLoadingTransactions,
);

export const getIsLoadingPayments = createSelector(
  getBankAccountingState,
  (state) => state.isLoadingPayments,
);

export const getPaymentsList = createSelector(getBankAccountingState, (state) => state.paymentsList);

export const getIsLoadingBankData = createSelector(
  getBankAccountingState,
  (state) => state.isLoadingBankData,
);

export const getMatchingTransactions = createSelector(
  getBankAccountingState,
  (state) => state.matchingTransactions,
);

export const getIsLoadingMatchingTransactions = createSelector(
  getBankAccountingState,
  (state) => state.isLoadingMatchingTransactions,
);

export const getAssignedTransaction = createSelector(
  getBankAccountingState,
  (state) => state.assignedTransaction,
);

export const getIsLoadingAssignedTransaction = createSelector(
  getBankAccountingState,
  (state) => state.isLoadingAssignedTransaction,
);

export const getAssignedJournalEntry = createSelector(
  getBankAccountingState,
  (state) => state.assignedJournalEntry,
);

export const getIsLoadingAssignedJournalEntry = createSelector(
  getBankAccountingState,
  (state) => state.isLoadingAssignedJournalEntry,
);
