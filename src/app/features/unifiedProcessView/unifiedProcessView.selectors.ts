import {createFeatureSelector, createSelector} from '@ngrx/store';
import {UnifiedProcessViewState} from './unifiedProcessView.reducer';
import {getInfoUnitsEntities, getRefObjectById} from '@app/core/entities';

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

const getSelectedMultipleInformationUnitIds = createSelector(
  getUnifiedProcessViewState,
  state => state.selectedMultipleInfoUnitIds
);

export const getSelectedMultipleInformationUnits = createSelector(
  getSelectedMultipleInformationUnitIds,
  getInfoUnitsEntities,
  (selectedIds, entities) => {
    const result = [];
    selectedIds.forEach(selectedId => {
      if (entities[selectedId]) {
        result.push(entities[selectedId]);
      }
    });
    return result;
  }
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

export const getCopyDetailsForm = createSelector(
  getUnifiedProcessViewState,
  state => state.detailsForm
);

export const getBookingAccounts = createSelector(
  (state, {id}) => getRefObjectById(state, {id}),
  state => state.bookingAccounts
);
