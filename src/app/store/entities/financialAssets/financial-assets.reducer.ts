import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { FinancialAsset } from '@app/shared/models';
import { FinancialAssetsActions } from './financial-assets.actions';

export interface FinancialAssetsState extends EntityState<FinancialAsset> {
  isListingLoading: boolean;
  isActionLoading: boolean;
  lastUpdatedFinancialAsset: FinancialAsset;
}

export const adapter: EntityAdapter<FinancialAsset> = createEntityAdapter<FinancialAsset>();

export const initialState: FinancialAssetsState = adapter.getInitialState({
  isListingLoading: false,
  isActionLoading: false,
  lastUpdatedFinancialAsset: null,
});

const reducer = createReducer(
  initialState,
  on(FinancialAssetsActions.FetchFinancialAssets, (state, { useLoading }) => ({
    ...state,
    isListingLoading: useLoading,
  })),
  on(FinancialAssetsActions.FetchFinancialAssetsSuccess, (state, { financialAssets }) =>
    adapter.setAll(financialAssets, { ...state, isListingLoading: false }),
  ),
  on(FinancialAssetsActions.FetchFinancialAssetsFail, (state) => ({ ...state, isListingLoading: false })),

  on(FinancialAssetsActions.FetchBatchFinancialAssets, (state) => ({
    ...state,
    isListingLoading: true,
  })),
  on(FinancialAssetsActions.FetchBatchFinancialAssetsSuccess, (state, { financialAssets }) =>
    adapter.setAll(financialAssets, { ...state, isListingLoading: false }),
  ),
  on(FinancialAssetsActions.FetchBatchFinancialAssetsFail, (state) => ({
    ...state,
    isListingLoading: false,
  })),
  on(FinancialAssetsActions.CreateFinancialAsset, (state) => ({
    ...state,
    isActionLoading: true,
    lastUpdatedFinancialAsset: null,
  })),
  on(FinancialAssetsActions.CreateFinancialAssetSuccess, (state, { financialAsset }) =>
    adapter.upsertOne(financialAsset, {
      ...state,
      isActionLoading: false,
      lastUpdatedFinancialAsset: financialAsset,
    }),
  ),
  on(FinancialAssetsActions.CreateFinancialAssetFail, (state) => ({
    ...state,
    isActionLoading: false,
    lastUpdatedFinancialAsset: null,
  })),

  on(FinancialAssetsActions.UpdateFinancialAsset, (state) => ({
    ...state,
    isActionLoading: true,
    lastUpdatedFinancialAsset: null,
  })),
  on(FinancialAssetsActions.DeleteFinancialAssetImageSuccess, (state, { financialAsset }) =>
    adapter.upsertOne(financialAsset, {
      ...state,
      isActionLoading: false,
      lastUpdatedFinancialAsset: financialAsset,
    }),
  ),
  on(FinancialAssetsActions.UpdateFinancialAssetSuccess, (state, { financialAsset }) =>
    adapter.upsertOne(financialAsset, {
      ...state,
      isActionLoading: false,
      lastUpdatedFinancialAsset: financialAsset,
    }),
  ),
  on(FinancialAssetsActions.UpdateFinancialAssetFail, (state) => ({
    ...state,
    isActionLoading: false,
    lastUpdatedFinancialAsset: null,
  })),

  on(FinancialAssetsActions.ArchiveFinancialAsset, (state) => ({ ...state, isActionLoading: true })),
  on(FinancialAssetsActions.ArchiveFinancialAssetSuccess, (state, { financialAsset }) =>
    adapter.removeOne(financialAsset.id, { ...state, isActionLoading: false }),
  ),
  on(FinancialAssetsActions.ArchiveFinancialAssetFail, (state) => ({ ...state, isActionLoading: false })),
);

export function FinancialAssetsReducer(state: FinancialAssetsState, action: Action): FinancialAssetsState {
  return reducer(state, action);
}

export const FinancialAssetsSelectors = adapter.getSelectors();
