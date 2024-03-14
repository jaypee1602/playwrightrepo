import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { CostCentersSelectors } from '@app/store/entities/costCenters/costCenters.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getCostCentersState = createSelector(getEntityState, (state: EntityState) => state.costCenters);

export const getCostCentersIsLoading = createSelector(getCostCentersState, (state) => state.isLoading);
export const getCostCentersAll = createSelector(getCostCentersState, CostCentersSelectors.selectAll);
export const getCostCenters1All = createSelector(getCostCentersAll, (costCenters) =>
  costCenters.filter((costCenter) => costCenter.isCostCenter1),
);
export const getCostCenters2All = createSelector(getCostCentersAll, (costCenters) =>
  costCenters.filter((costCenter) => !costCenter.isCostCenter1),
);
export const getCostCenters1byRefObjectId = (refObjectId) =>
  createSelector(getCostCentersAll, (costCenters) =>
    costCenters.filter((costCenter) => costCenter.refObjectId === refObjectId && costCenter.isCostCenter1),
  );
export const getCostCenters2byRefObjectId = (refObjectId) =>
  createSelector(getCostCentersAll, (costCenters) =>
    costCenters.filter((costCenter) => costCenter.refObjectId === refObjectId && !costCenter.isCostCenter1),
  );
export const getCostCentersByRefObjectId = createSelector(getCostCentersAll, (costCenters, refObjectId) =>
  costCenters.filter((costCenter) => costCenter.refObjectId === refObjectId),
);
export const getCostCenterNameExists = ({ name, id }) =>
  createSelector(
    getCostCentersAll,
    (costCenters) =>
      !!costCenters.find(
        (costCenter) =>
          name && costCenter?.name.toLowerCase() === name.toLowerCase() && costCenter?.id !== id,
      ),
  );
