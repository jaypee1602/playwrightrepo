import { Action, createReducer, on } from '@ngrx/store';
import { JournalEntry } from '@app/core/models';
import * as actions from './accounting.actions';

export interface AccountingState {
  isLoading: boolean;
  isCreating: boolean;
  errorMessage: any;
  journalEntries: JournalEntry[];
}

export const initialState: AccountingState = {
  isLoading: false,
  isCreating: false,
  errorMessage: null,
  journalEntries: [],
};

const accountingReducer = createReducer(
  initialState,
  on(actions.addManualBooking, (state) => ({
    ...state,
    errorMessage: null,
    isCreating: true,
  })),
  on(actions.addManualBookingSuccess, (state) => ({
    ...state,
    errorMessage: null,
    isCreating: false,
  })),
  on(actions.addManualBookingError, (state, { error }) => ({
    ...state,
    errorMessage: error,
    isCreating: false,
  })),
  on(
    actions.getJournalEntriesByRefObjectSuccess,
    (state, { journalEntries }) => ({
      ...state,
      journalEntries,
      isLoading: false,
    }),
  ),
  on(actions.deleteJournalEntrySuccess, (state, { entryId }) => ({
    ...state,
    journalEntries: state.journalEntries.filter(
      (entry) => entry.id !== entryId,
    ),
    isLoading: false,
  })),
  on(actions.getJournalEntriesByRefObjectError, (state, { error }) => ({
    ...state,
    errorMessage: error,
    isLoading: false,
  })),
);

export function reducer(state: AccountingState, action: Action) {
  return accountingReducer(state, action);
}
