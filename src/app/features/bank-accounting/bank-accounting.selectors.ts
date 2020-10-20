import {createFeatureSelector, createSelector} from '@ngrx/store';
import {BankAccountingState} from './bank-accounting.reducer';

export const getBankAccountingState = createFeatureSelector<BankAccountingState>(
  'bankAccounting'
);

export const getInfoUnitsIsLoading = createSelector(
  getBankAccountingState,
  state => state.isLoadingInfoUnits
);

export const getCashBookTransactions = createSelector(
  getBankAccountingState,
  state => state.cashBookTransactions
);

export const getCashBookTransactionsIsLoading = createSelector(
  getBankAccountingState,
  state => state.isLoadingTransactions
);

export const getIsLoadingPayments = createSelector(
  getBankAccountingState,
  state => state.isLoadingPayments
);

export const getPaymentsList = createSelector(
  getBankAccountingState,
  state => state.paymentsList
);

export const getIsLoadingBankData = createSelector(
  getBankAccountingState,
  state => state.isLoadingBankData
);
