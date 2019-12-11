import {createFeatureSelector, createSelector} from '@ngrx/store';
import {UnifiedProcessViewState} from './unifiedProcessView.reducer';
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

export const getSelectedInformationUnit = createSelector(
  getSelectedInformationUnitId,
  getInfoUnitsEntities,
  (selectedId, entities) => entities[selectedId]
);

export const getInformationUnits = createSelector(
  getInformationUnitsIds,
  getInfoUnitsEntities,
  (ids, entities) => ids.map(id => entities[id]).filter(item => !!item)
);

export const getIsLoading = createSelector(
  getUnifiedProcessViewState,
  state => state.isLoading
);

export const getJournalEntries = createSelector(
  getUnifiedProcessViewState,
  state => state.journalEntries
);

export const getAccounts = createSelector(
  getUnifiedProcessViewState,
  state => state.accounts
);

export const getIsLoadingAccounts = createSelector(
  getUnifiedProcessViewState,
  state => state.isLoadingAccounts
);

export const getCopyDetailsForm = createSelector(
  getUnifiedProcessViewState,
  state => state.detailsForm
);
