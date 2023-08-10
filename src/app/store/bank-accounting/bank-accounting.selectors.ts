import { createFeatureSelector, createSelector } from '@ngrx/store';
import { BankAccountingState } from './bank-accounting.reducer';

export const getBankAccountingState = createFeatureSelector<BankAccountingState>('bankAccounting');

export const getIsLoadingPaymentProcess = createSelector(
  getBankAccountingState,
  (state) => state.isLoadingPaymentProcess,
);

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

export const getAssignedTransaction = createSelector(
  getBankAccountingState,
  (state) => state.assignedTransaction,
);

export const getIsLoadingAssignedTransaction = createSelector(
  getBankAccountingState,
  (state) => state.isLoadingAssignedTransaction,
);
