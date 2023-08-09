import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { FinancialAsset } from '@app/shared/models';
import { FinancialAssetsActions } from './financial-assets.actions';

export type FinancialAssetsState = EntityState<FinancialAsset>;

export const adapter: EntityAdapter<FinancialAsset> = createEntityAdapter<FinancialAsset>();

export const initialState: FinancialAssetsState = adapter.getInitialState();

const reducer = createReducer(
  initialState,
  on(FinancialAssetsActions.FinancialAssetsLoadSuccess, (state, { financialAssets }) =>
    adapter.upsertMany(financialAssets, state),
  ),
);

export function FinancialAssetsReducer(state: FinancialAssetsState, action: Action): FinancialAssetsState {
  return reducer(state, action);
}

export const FinancialAssetsSelectors = adapter.getSelectors();
