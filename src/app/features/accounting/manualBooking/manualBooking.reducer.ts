import { Action, createReducer, on } from '@ngrx/store';
import * as actions from './manualBooking.actions';
import { JournalEntry } from '@app/core/models';

export interface ManualBookingState {
  isLoading: boolean;
  isCreating: boolean;
  errorMessage: any;
  journalEntries: JournalEntry[];
}

export const initialState: ManualBookingState = {
  isLoading: false,
  isCreating: false,
  errorMessage: null,
  journalEntries: [],
};

const manualBookingReducer = createReducer(
  initialState,
  on(actions.addManualBooking, state => ({...state, errorMessage: null, isCreating: true})),
  on(actions.addManualBookingSuccess, state => ({...state, errorMessage: null, isCreating: false})),
  on(actions.addManualBookingError, (state, { error }) => ({...state, errorMessage: error, isCreating: false})),
  on(actions.getJournalEntriesByRefObjectSuccess, (state, { journalEntries }) => ({
    ...state,
    journalEntries: journalEntries.filter(entry => entry.sourceType === 'MANUAL_BOOKING'),
    isLoading: false
  })),
  on(actions.deleteJournalEntryByIdSuccess, (state, { entryId }) => ({
    ...state,
    journalEntries: state.journalEntries.filter(entry => entry.id !== entryId),
    isLoading: false
  })),
  on(actions.getJournalEntriesByRefObjectError, (state, { error }) => ({...state, errorMessage: error, isLoading: false})),
);

export function reducer(state: ManualBookingState, action: Action) {
  return manualBookingReducer(state, action);
}
