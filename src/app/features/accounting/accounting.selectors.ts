import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AccountingState } from './accounting.reducer';

export const getAccountingState = createFeatureSelector<AccountingState>(
  'accounting',
);

export const getIsLoading = createSelector(
  getAccountingState,
  (state) => state.isLoading,
);

export const getIsCreating = createSelector(
  getAccountingState,
  (state) => state.isCreating,
);

export const getErrorMessage = createSelector(
  getAccountingState,
  (state) => state.errorMessage,
);

export const getJournalEntries = createSelector(
  getAccountingState,
  (state) => state.journalEntries,
);
