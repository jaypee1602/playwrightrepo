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

export const getBookingAccounts = createSelector(
  (state, {id}) => getRefObjectById(state, {id}),
  state => state.bookingAccounts && state.bookingAccounts.filter(account => !!account.upvAccount)
);

export const getErrorMessage = createSelector(
  getManualBookingState,
  state => state.errorMessage
);

export const getJournalEntries = createSelector(
  getManualBookingState,
  state => state.journalEntries
);
