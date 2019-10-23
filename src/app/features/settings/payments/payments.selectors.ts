import { createFeatureSelector, createSelector } from '@ngrx/store';
import { PaymentsState } from './payments.reducer';

export const getPaymentsState = createFeatureSelector<PaymentsState>(
  'payments'
);

export const getIsLoadingBanks = createSelector(
  getPaymentsState,
  state => state.isSearchingBanks
);

export const getBanks = createSelector(
  getPaymentsState,
  state => state.banks
);

