import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ManualBookingState } from './manualBooking.reducer';
import {getRefObjectById} from '@app/core/entities';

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

export const getErrorMessage = createSelector(
  getManualBookingState,
  state => state.errorMessage
);

export const getJournalEntries = createSelector(
  getManualBookingState,
  state => state.journalEntries
);
