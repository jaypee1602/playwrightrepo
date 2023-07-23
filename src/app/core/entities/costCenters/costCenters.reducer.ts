import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { CostCenter } from '@app/shared/models';
import { CostCentersActions } from './costCenters.actions';

export interface CostCentersState extends EntityState<CostCenter> {
  isLoading: boolean;
}

export const adapter: EntityAdapter<CostCenter> = createEntityAdapter<CostCenter>({});

export const initialState: CostCentersState = adapter.getInitialState({
  isLoading: false,
});

const reducer = createReducer(
  initialState,
  on(CostCentersActions.CostCentersLoad, (state, { isLoading }) => ({
    ...state,
    isLoading: isLoading !== undefined ? isLoading : true,
  })),
  on(CostCentersActions.CostCentersLoadSuccess, (state, { costCentersData }) =>
    adapter.upsertMany([...costCentersData.costCenters1, ...costCentersData.costCenters2], {
      ...state,
      isLoading: false,
    }),
  ),
  on(CostCentersActions.CostCentersLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(CostCentersActions.UpsertCostCenterSuccess, (state, { costCenter }) =>
    adapter.upsertOne(costCenter, { ...state }),
  ),
  on(CostCentersActions.DeleteCostCenterSuccess, (state, { costCenterId }) =>
    adapter.removeOne(costCenterId, { ...state }),
  ),
);

export function CostCentersReducer(state: CostCentersState, action: Action): CostCentersState {
  return reducer(state, action);
}

export const CostCentersSelectors = adapter.getSelectors();
