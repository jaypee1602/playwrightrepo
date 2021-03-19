import { Action, createReducer, on } from '@ngrx/store';
import { JournalEntry, JournalEntrySourceType } from '@app/core/models';
import * as actions from './documents.actions';

export interface DocumentsState {
  journalEntries: JournalEntry[];
}

export const initialState: DocumentsState = {
  journalEntries: null,
};

const documentsReducer = createReducer(
  initialState,
  on(actions.getJournalEntriesByInfoUnitId, (state) => ({
    ...state,
    journalEntries: null,
  })),
  on(
    actions.getJournalEntriesByInfoUnitIdSuccess,
    (state, { journalEntries }) => ({
      ...state,
      journalEntries: journalEntries.filter(
        (entry) => entry.sourceType === JournalEntrySourceType.UPV,
      ),
    }),
  ),
  on(actions.getJournalEntriesByInfoUnitIdFail, (state) => ({
    ...state,
    journalEntries: null,
  })),
);

export function reducer(state: DocumentsState, action: Action) {
  return documentsReducer(state, action);
}
