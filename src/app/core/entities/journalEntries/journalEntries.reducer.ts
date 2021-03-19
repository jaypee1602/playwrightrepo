import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { JournalEntry, JournalEntryExportContainer } from '@app/core/models';
import * as unifiedProcessViewActions from '@app/features/unifiedProcessView/unifiedProcessView.actions';
import * as AccountingActions from '@app/features/accounting/accounting.actions';
import { JournalEntriesActions } from './journalEntries.actions';

export interface JournalEntriesState extends EntityState<JournalEntry> {
  isLoading: boolean;
  exportContainersIsLoading: boolean;
  exportContainers: JournalEntryExportContainer[];
}
export const adapter: EntityAdapter<JournalEntry> = createEntityAdapter<JournalEntry>();
export const initialState: JournalEntriesState = adapter.getInitialState({
  isLoading: false,
  exportContainersIsLoading: false,
  exportContainers: null,
});

const reducer = createReducer(
  initialState,
  on(JournalEntriesActions.JournalEntriesLoad, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(
    JournalEntriesActions.JournalEntriesLoadSuccess,
    JournalEntriesActions.CreateNewJournalEntries,
    (state, { journalEntries }) =>
      adapter.upsertMany(journalEntries, { ...state, isLoading: false }),
  ),
  on(JournalEntriesActions.JournalEntriesLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(
    JournalEntriesActions.UpdateJournalEntrySuccess,
    AccountingActions.updateManualBookingSuccess,
    (state, { journalEntry }) => adapter.upsertOne(journalEntry, { ...state }),
  ),
  on(JournalEntriesActions.DeleteJournalEntries, (state, { entryIds }) =>
    adapter.removeMany(entryIds, { ...state }),
  ),
  on(
    unifiedProcessViewActions.deleteJournalEntry,
    AccountingActions.deleteJournalEntrySuccess,
    (state, { entryId }) => adapter.removeOne(entryId, { ...state }),
  ),
  on(
    JournalEntriesActions.UpdateJournalEntriesSuccess,
    (state, { journalEntries }) =>
      adapter.upsertMany(journalEntries, { ...state }),
  ),
  on(JournalEntriesActions.CreateNewExportContainer, (state) => ({
    ...state,
    exportContainersIsLoading: true,
  })),
  on(JournalEntriesActions.LoadExportContainers, (state) => ({
    ...state,
    exportContainers: [],
    exportContainersIsLoading: true,
  })),
  on(
    JournalEntriesActions.CreateNewExportContainerSuccess,
    (state, { journalEntryContainer }) => ({
      ...state,
      exportContainers: state.exportContainers
        ? [...state.exportContainers, journalEntryContainer]
        : [journalEntryContainer],
      exportContainersIsLoading: false,
    }),
  ),
  on(
    JournalEntriesActions.LoadExportContainersSuccess,
    (state, { journalEntryContainers }) => ({
      ...state,
      exportContainers: journalEntryContainers,
      exportContainersIsLoading: false,
    }),
  ),
  on(
    JournalEntriesActions.LoadExportContainersFail,
    JournalEntriesActions.CreateNewExportContainer,
    (state) => ({
      ...state,
      exportContainersIsLoading: false,
    }),
  ),
  on(
    JournalEntriesActions.LoadExportContainersSuccess,
    (state, { journalEntryContainers }) => ({
      ...state,
      journalEntryContainers,
      exportContainersIsLoading: false,
    }),
  ),
);

export function JournalEntriesReducer(
  state: JournalEntriesState,
  action: Action,
) {
  return reducer(state, action);
}

export const JournalEntriesSelectors = adapter.getSelectors();
