import { errorMessage } from './../../../core/store/auth/auth.selectors';
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ManualBookingState } from './manualBooking.reducer';
import { getInfoUnitsEntities } from '@app/core/entities';

export const getManualBookingState = createFeatureSelector<ManualBookingState>(
  'manualBooking'
);

export const getIsLoading = createSelector(
  getManualBookingState,
  state => state.isLoading
);

export const getIsCreating = createSelector(
  getManualBookingState,
  state => state.isCreating
);

export const getIsLoadingAccounts = createSelector(
  getManualBookingState,
  state => state.isLoadingAccounts
);

export const getAccounts = createSelector(
  getManualBookingState,
  state => state.accounts
);

export const getErrorMessage = createSelector(
  getManualBookingState,
  state => state.errorMessage
);

export const getJournalEntries = createSelector(
  getManualBookingState,
  state => state.journalEntries
);

// export const getInformationUnitsIds = createSelector(
//   getManualBookingState,
//   state => state.infoUnitsIds
// );

// export const getSelectedInformationUnitId = createSelector(
//   getManualBookingState,
//   state => state.selectedInfoUnitId
// );

// export const getSelectedInformationUnit = createSelector(
//   getSelectedInformationUnitId,
//   getInfoUnitsEntities,
//   (selectedId, entities) => entities[selectedId]
// );

// export const getInformationUnits = createSelector(
//   getInformationUnitsIds,
//   getInfoUnitsEntities,
//   (ids, entities) => ids.map(id => entities[id])
// );
