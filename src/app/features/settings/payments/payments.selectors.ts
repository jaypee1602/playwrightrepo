import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PaymentsState } from './payments.reducer';

export const getPaymentsState = createFeatureSelector<PaymentsState>('payments');

export const getIsLoadingBanks = createSelector(getPaymentsState, (state) => state.isSearchingBanks);

export const getBanks = createSelector(getPaymentsState, (state) => state.banks);

export const getIsLoadingBankData = createSelector(getPaymentsState, (state) => state.isLoadingBankData);

export const getIsLoadingRefreshConnection = createSelector(
  getPaymentsState,
  (state) => state.isLoadingRefreshConnection,
);

export const getIsLoadingRefreshAllConnections = createSelector(
  getPaymentsState,
  (state) => state.isLoadingRefreshAllConnection,
);
