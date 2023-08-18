import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { FinancialAsset } from '@app/shared/models';
import { FinancialAssetsActions } from './financial-assets.actions';

export interface FinancialAssetsState extends EntityState<FinancialAsset> {
  isLoading: boolean;
}

export const adapter: EntityAdapter<FinancialAsset> = createEntityAdapter<FinancialAsset>();

export const initialState: FinancialAssetsState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(FinancialAssetsActions.FetchFinancialAssets, (state) => ({ ...state, isLoading: true })),
  on(FinancialAssetsActions.FetchFinancialAssetsSuccess, (state, { financialAssets }) =>
    adapter.setAll(financialAssets, { ...state, isLoading: false }),
  ),
  on(FinancialAssetsActions.FetchFinancialAssetsFail, (state) => ({ ...state, isLoading: false })),

  on(FinancialAssetsActions.CreateFinancialAsset, (state) => ({ ...state, isLoading: true })),
  on(FinancialAssetsActions.CreateFinancialAssetSuccess, (state, { financialAsset }) =>
    adapter.upsertOne(financialAsset, { ...state, isLoading: false }),
  ),
  on(FinancialAssetsActions.CreateFinancialAssetFail, (state) => ({ ...state, isLoading: false })),

  on(FinancialAssetsActions.UpdateFinancialAsset, (state) => ({ ...state, isLoading: true })),
  on(FinancialAssetsActions.UpdateFinancialAssetSuccess, (state, { financialAsset }) =>
    adapter.upsertOne(financialAsset, { ...state, isLoading: false }),
  ),
  on(FinancialAssetsActions.UpdateFinancialAssetFail, (state) => ({ ...state, isLoading: false })),
);

export function FinancialAssetsReducer(state: FinancialAssetsState, action: Action): FinancialAssetsState {
  return reducer(state, action);
}

export const FinancialAssetsSelectors = adapter.getSelectors();
