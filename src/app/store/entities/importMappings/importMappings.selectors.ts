import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { ImportMappingsSelectors } from '@app/store/entities/importMappings/importMappings.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');
export const getImportMappingsState = createSelector(
  getEntityState,
  (state: EntityState) => state.importMappings,
);

export const getImportMappingsAll = createSelector(getImportMappingsState, ImportMappingsSelectors.selectAll);
export const getImportMappingsIsLoading = createSelector(getImportMappingsState, (state) => state.isLoading);
export const getImportMappingsByRefObjectId = (refObjectId) =>
  createSelector(getImportMappingsAll, (importMappings) =>
    importMappings.filter((importMapping) => importMapping.refObjectId === refObjectId),
  );
export const getImportMappingNameExists = ({ name }) =>
  createSelector(
    getImportMappingsAll,
    (importMappings) =>
      !!importMappings.find(
        (importMapping) => name && importMapping?.name?.toLowerCase() === name.toLowerCase(),
      ),
  );
