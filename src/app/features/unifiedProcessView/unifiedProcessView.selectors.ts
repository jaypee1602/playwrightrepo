import {createFeatureSelector, createSelector} from '@ngrx/store';
import {UnifiedProcessViewState} from './unifiedProcessView.reducer';
// import { selectAllInformationUnits } from '@app/core/entities/informationUnits/informationUnits.selectors';
import {getInfoUnitsEntities} from '@app/core/entities';

export const getUnifiedProcessViewState = createFeatureSelector<UnifiedProcessViewState>(
  'unifiedProcessView'
);

export const getInformationUnitsIds = createSelector(
  getUnifiedProcessViewState,
  state => state.infoUnitsIds
);

export const getSelectedInformationUnitId = createSelector(
  getUnifiedProcessViewState,
  state => state.selectedInfoUnitId
);

export const getLoading = createSelector(
  getUnifiedProcessViewState,
  state => state.isLoading
);

export const getErrorMessage = createSelector(
  getUnifiedProcessViewState,
  state => state.errorMessage
);

export const getSelectedInformationUnit = createSelector(
  getSelectedInformationUnitId,
  getInfoUnitsEntities,
  (selectedId, entities) => entities[selectedId]
);

export const getInformationUnits = createSelector(
  getInformationUnitsIds,
  getInfoUnitsEntities,
  (ids, entities) => ids.map(id => entities[id])
);
