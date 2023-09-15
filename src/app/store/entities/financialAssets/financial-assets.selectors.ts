import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { FinancialAssetsSelectors } from '@app/store/entities/financialAssets/financial-assets.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getFinancialAssetsState = createSelector(
  getEntityState,
  (state: EntityState) => state.financialAssets,
);
export const getFinancialAssets = createSelector(getFinancialAssetsState, FinancialAssetsSelectors.selectAll);

export const selectFinancialAssetsLoadingState = createSelector(
  getFinancialAssetsState,
  (state) => state.isListingLoading,
);

export const selectFinAssetAfterUpdate = createSelector(
  getFinancialAssetsState,
  (state) => state.lastUpdatedFinancialAsset,
);
