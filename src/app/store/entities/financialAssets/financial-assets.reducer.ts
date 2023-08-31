import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { FinancialAsset } from '@app/shared/models';
import { FinancialAssetsActions } from './financial-assets.actions';

export interface FinancialAssetsState extends EntityState<FinancialAsset> {
  isListingLoading: boolean;
  isActionLoading: boolean;
}

export const adapter: EntityAdapter<FinancialAsset> = createEntityAdapter<FinancialAsset>();

export const initialState: FinancialAssetsState = adapter.getInitialState({
  isListingLoading: false,
  isActionLoading: false,
});

const reducer = createReducer(
  initialState,
  on(FinancialAssetsActions.FetchFinancialAssets, (state) => ({ ...state, isLoading: true })),
  on(FinancialAssetsActions.FetchFinancialAssetsSuccess, (state, { financialAssets }) =>
    adapter.setAll(financialAssets, { ...state, isLoading: false }),
  ),
  on(FinancialAssetsActions.FetchFinancialAssetsFail, (state) => ({ ...state, isLoading: false })),

  on(FinancialAssetsActions.CreateFinancialAsset, (state) => ({ ...state, isActionLoading: true })),
  on(FinancialAssetsActions.CreateFinancialAssetSuccess, (state, { financialAsset }) =>
    adapter.upsertOne(financialAsset, { ...state, isActionLoading: false }),
  ),
  on(FinancialAssetsActions.CreateFinancialAssetFail, (state) => ({ ...state, isActionLoading: false })),

  on(FinancialAssetsActions.UpdateFinancialAsset, (state) => ({ ...state, isActionLoading: true })),
  on(FinancialAssetsActions.UpdateFinancialAssetSuccess, (state, { financialAsset }) =>
    adapter.upsertOne(financialAsset, { ...state, isActionLoading: false }),
  ),
  on(FinancialAssetsActions.UpdateFinancialAssetFail, (state) => ({ ...state, isActionLoading: false })),

  on(FinancialAssetsActions.ArchiveFinancialAsset, (state) => ({ ...state, isActionLoading: true })),
  on(FinancialAssetsActions.ArchiveFinancialAssetSuccess, (state, { financialAsset }) =>
    adapter.updateOne(
      { id: financialAsset.id, changes: financialAsset },
      { ...state, isActionLoading: false },
    ),
  ),
  on(FinancialAssetsActions.ArchiveFinancialAssetFail, (state) => ({ ...state, isActionLoading: false })),
);

export function FinancialAssetsReducer(state: FinancialAssetsState, action: Action): FinancialAssetsState {
  return reducer(state, action);
}

export const FinancialAssetsSelectors = adapter.getSelectors();
