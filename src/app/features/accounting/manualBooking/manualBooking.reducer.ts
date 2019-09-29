import { Action, createReducer, on } from '@ngrx/store';
import * as actions from './manualBooking.actions';
import { Account, JournalEntry } from '@app/core/models';

export interface ManualBookingState {
  previewMode: boolean;
  isLoading: boolean;
  isLoadingAccounts: boolean;
  isCreating: boolean;
  errorMessage: any;
  infoUnitsIds: number[];
  accounts: Account[];
  journalEntries: JournalEntry[];
}

export const initialState: ManualBookingState = {
  previewMode: false,
  isLoading: false,
  isLoadingAccounts: false,
  isCreating: false,
  errorMessage: null,
  infoUnitsIds: [],
  accounts: [],
  journalEntries: [],
};

const manualBookingReducer = createReducer(
  initialState,
  on(actions.addManualBooking, (state) => ({...state, errorMessage: null, isCreating: true})),
  on(actions.addManualBookingSuccess, (state) => ({...state, errorMessage: null, isCreating: false})),
  on(actions.addManualBookingError, (state, { error }) => ({...state, errorMessage: error, isCreating: false})),
  on(actions.getAccountsByRefObject, (state) => ({...state, errorMessage: null, accounts: [], isLoadingAccounts: true})),
  on(actions.getAccountsByRefObjectSuccess, (state, { accounts }) => ({...state, accounts, isLoadingAccounts: false})),
  on(actions.getAccountsByRefObjectError, (state, { error }) => ({...state, errorMessage: error, isLoadingAccounts: false})),
  on(actions.getJournalEntriesByRefObjectSuccess, (state, { journalEntries }) => ({...state, journalEntries, isLoading: false})),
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
