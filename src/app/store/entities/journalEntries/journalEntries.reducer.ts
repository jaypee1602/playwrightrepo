import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { JournalEntry, JournalEntryExportContainer, Paging } from '@app/shared/models';
import { JournalEntriesActions } from './journalEntries.actions';

export interface JournalEntriesState extends EntityState<JournalEntry> {
  isLoading: boolean;
  exportContainersIsLoading: boolean;
  exportContainers: JournalEntryExportContainer[];
  isLoadingAssignedJournalEntry: boolean;
  pageable: Paging;
  groupedByDate: { date: string; pageable: Paging }[];
}
export const adapter: EntityAdapter<JournalEntry> = createEntityAdapter<JournalEntry>();
export const initialState: JournalEntriesState = adapter.getInitialState({
  isLoading: false,
  exportContainersIsLoading: false,
  exportContainers: null,
  isLoadingAssignedJournalEntry: false,
  pageable: null,
  groupedByDate: [],
});

const reducer = createReducer(
  initialState,
  on(JournalEntriesActions.JournalEntriesLoad, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(JournalEntriesActions.ClearGroupedJournalEntries, (state) =>
    adapter.removeAll({ ...state, isLoading: false }),
  ),
  on(JournalEntriesActions.CreateNewJournalEntriesSuccess, (state, { journalEntries }) =>
    adapter.upsertMany(journalEntries, { ...state, isLoading: false }),
  ),
  on(JournalEntriesActions.RemoveJournalEntriesByGroupDate, (state, { date }) => ({
    ...state,
    groupedByDate: state.groupedByDate.filter((item) => item.date !== date),
  })),
  on(JournalEntriesActions.JournalEntriesLoadSuccess, (state, { journalEntries, pageable, date }) =>
    adapter.addMany(journalEntries, {
      ...state,
      isLoading: false,
      pageable,
      groupedByDate: [
        ...state.groupedByDate,
        {
          date,
          pageable,
        },
      ],
    }),
  ),
  on(JournalEntriesActions.JournalEntriesLoadPaginatedSuccess, (state, { journalEntries, pageable }) =>
    adapter.setAll(journalEntries, {
      ...state,
      isLoading: false,
      pageable,
    }),
  ),
  on(JournalEntriesActions.JournalEntriesLoadFail, (state) => ({
    ...state,
    isLoading: false,
  })),
  on(JournalEntriesActions.GetJournalEntryById, (state) => ({
    ...state,
    isLoadingAssignedJournalEntry: true,
  })),
  on(
    JournalEntriesActions.GetJournalEntryByIdSuccess,
    JournalEntriesActions.GetJournalEntryByIdFail,
    (state) => ({
      ...state,
      isLoadingAssignedJournalEntry: false,
    }),
  ),
  on(
    JournalEntriesActions.UpdateJournalEntrySuccess,
    JournalEntriesActions.GetJournalEntryByIdSuccess,
    (state, { journalEntry }) => adapter.upsertOne(journalEntry, { ...state }),
  ),
  on(JournalEntriesActions.DeleteJournalEntriesSuccess, (state, { entryIds }) =>
    adapter.removeMany(entryIds, { ...state }),
  ),
  on(JournalEntriesActions.UpdateJournalEntriesSuccess, (state, { journalEntries }) =>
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
  on(JournalEntriesActions.CreateNewExportContainerSuccess, (state, { journalEntryContainer }) => ({
    ...state,
    exportContainers: state.exportContainers
      ? [...state.exportContainers, journalEntryContainer]
      : [journalEntryContainer],
    exportContainersIsLoading: false,
  })),
  on(JournalEntriesActions.LoadExportContainersSuccess, (state, { journalEntryContainers }) => ({
    ...state,
    exportContainers: journalEntryContainers,
    exportContainersIsLoading: false,
  })),
  on(
    JournalEntriesActions.LoadExportContainersFail,
    JournalEntriesActions.CreateNewExportContainer,
    (state) => ({
      ...state,
      exportContainersIsLoading: false,
    }),
  ),
  on(JournalEntriesActions.LoadExportContainersSuccess, (state, { journalEntryContainers }) => ({
    ...state,
    journalEntryContainers,
    exportContainersIsLoading: false,
  })),
);

export function JournalEntriesReducer(state: JournalEntriesState, action: Action): JournalEntriesState {
  return reducer(state, action);
}

export const JournalEntriesSelectors = adapter.getSelectors();
