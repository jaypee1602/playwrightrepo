import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { ImportContainersSelectors } from '@app/store/entities/importContainers/importContainers.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');
export const getImportContainersState = createSelector(
  getEntityState,
  (state: EntityState) => state.importContainers,
);

export const getImportContainersAll = createSelector(
  getImportContainersState,
  ImportContainersSelectors.selectAll,
);
export const getImportContainersIsLoading = createSelector(
  getImportContainersState,
  (state) => state.isLoading,
);
export const getImportContainersByRefObjectId = (refObjectId) =>
  createSelector(getImportContainersAll, (importContainers) =>
    importContainers.filter((importMapping) => importMapping.refObjectId === refObjectId),
  );
export const getImportData = createSelector(getImportContainersState, (state) => state.importData);
export const getImportDataIsLoading = createSelector(
  getImportContainersState,
  (state) => state.importDataIsLoading,
);
export const getImportContainerIsCreating = createSelector(
  getImportContainersState,
  (state) => state.isCreating,
);
