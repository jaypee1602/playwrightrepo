import { createFeatureSelector, createSelector } from '@ngrx/store';
import { DocumentsState } from './documents.reducer';

export const getDocumentsState = createFeatureSelector<DocumentsState>(
  'documents',
);

export const getJournalEntries = createSelector(
  getDocumentsState,
  (state) => state.journalEntries,
);
