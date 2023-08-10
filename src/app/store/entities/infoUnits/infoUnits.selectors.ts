import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState, InfoUnitStatusNumber } from '@app/shared/models';
import { InfoUnitsSelectors } from '@app/store/entities/infoUnits/infoUnits.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getInfoUnitsState = createSelector(getEntityState, (state: EntityState) => state.infoUnits);

export const getInfoUnitsEntities = createSelector(getInfoUnitsState, InfoUnitsSelectors.selectEntities);
export const getInfoUnitsAll = createSelector(getInfoUnitsState, InfoUnitsSelectors.selectAll);
export const getInfoUnitsPagination = createSelector(getInfoUnitsState, (state) => state.pagination);
export const getSelectedInfoUnit = createSelector(getInfoUnitsState, (state) => state.selectedInfoUnit);
export const getInfoUnitsByStatusRange = (range) =>
  createSelector(getInfoUnitsAll, (infoUnits) =>
    infoUnits.filter((infoUnit) => {
      if (range?.min && !range?.max) {
        return InfoUnitStatusNumber[infoUnit.status] >= InfoUnitStatusNumber[range.min];
      }
      return (
        InfoUnitStatusNumber[infoUnit.status] >= InfoUnitStatusNumber[range.min] &&
        InfoUnitStatusNumber[infoUnit.status] < InfoUnitStatusNumber[range.max]
      );
    }),
  );
export const getInfoUnitsIsLoading = createSelector(getInfoUnitsState, (state) => state.isLoading);
export const getInfoUnitIsUpdating = createSelector(getInfoUnitsState, (state) => state.isInfoUnitUpdating);
export const getInfoUnitById = (id) =>
  createSelector(getInfoUnitsAll, (infoUnits) => infoUnits.find((infoUnit) => infoUnit.id === id));

export const getInfoUnitIsBumped = createSelector(getInfoUnitsState, (state) => state.isBumped);
export const getInfoUnitsByRefObject = (refObjectId) =>
  createSelector(getInfoUnitsAll, (infoUnits) =>
    infoUnits.filter((infoUnit) => infoUnit.refObjectId === refObjectId),
  );
