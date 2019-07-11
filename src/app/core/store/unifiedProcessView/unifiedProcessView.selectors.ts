import { createFeatureSelector, createSelector } from '@ngrx/store';
import { UnifiedProcessViewState } from './unifiedProcessView.reducer';
import { selectAllInformationUnits } from '@app/core/store/informationUnits/informationUnits.selectors';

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

export const getSelectedInformationUnit = createSelector(
  getSelectedInformationUnitId,
  selectAllInformationUnits,
  (selectedId, infoUnits) => infoUnits.find(item => item.id === selectedId)
);

export const getInformationUnits = createSelector(
  getSelectedInformationUnitId,
  selectAllInformationUnits,
  (ids, infoUnits) => infoUnits
);
