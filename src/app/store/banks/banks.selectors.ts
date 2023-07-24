import { createFeatureSelector, createSelector } from '@ngrx/store';
import { BanksState } from './banks.reducer';

export const getBanksState = createFeatureSelector<BanksState>('banks');

export const getIsLoadingBanks = createSelector(getBanksState, (state) => state.isSearchingBanks);

export const getBanks = createSelector(getBanksState, (state) => state.banks);

export const getIsLoadingBankData = createSelector(getBanksState, (state) => state.isLoadingBankData);

export const getIsLoadingRefreshConnection = createSelector(
  getBanksState,
  (state) => state.isLoadingRefreshConnection,
);

export const getIsLoadingRefreshAllConnections = createSelector(
  getBanksState,
  (state) => state.isLoadingRefreshAllConnection,
);
