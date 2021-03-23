import { createAction, props } from '@ngrx/store';
import { JournalEntryExportContainer, JournalEntry } from '@app/core/models';

export const JournalEntriesLoad = createAction(
  '[Journal Entries API] Load JournalEntries',
);

export const JournalEntriesLoadSuccess = createAction(
  '[Journal Entries API] Load JournalEntries Success',
  props<{ journalEntries: JournalEntry[] }>(),
);

export const JournalEntriesLoadFail = createAction(
  '[Journal Entries API] Load JournalEntries Fail',
  props<{ error: any }>(),
);

export const UpdateJournalEntry = createAction(
  '[Journal Entries API] Update Journal Entry',
  props<{ journalEntry: Partial<JournalEntry> }>(),
);

export const UpdateJournalEntrySuccess = createAction(
  '[Journal Entries API] Update Journal Entry Success',
  props<{ journalEntry: JournalEntry }>(),
);

export const UpdateJournalEntryFail = createAction(
  '[Journal Entries API] Update Journal Entry Fail',
  props<{ error: any }>(),
);

export const DeleteJournalEntries = createAction(
  '[Journal Entries API] Delete Journal Entries',
  props<{ entryIds: number[] }>(),
);

export const CreateNewJournalEntries = createAction(
  '[Journal Entries API] Create New Journal Entries',
  props<{ journalEntries: JournalEntry[] }>(),
);

export const LoadExportContainers = createAction(
  '[Journal Entries API] Load Journal Entries Export Containers',
  props<{ refObjectId: number }>(),
);

export const LoadExportContainersSuccess = createAction(
  '[Journal Entries API] Load Journal Entries Export Containers Success',
  props<{ journalEntryContainers: JournalEntryExportContainer[] }>(),
);

export const LoadExportContainersFail = createAction(
  '[Journal Entries API] Load Journal Entries Export Containers Fail',
  props<{ error: any }>(),
);

export const CreateNewExportContainer = createAction(
  '[Journal Entries API] Create New Journal Entries Export Container',
  props<{ refObjectId: number; yearMonth: string }>(),
);

export const CreateNewExportContainerSuccess = createAction(
  '[Journal Entries API] Create New Journal Entries Export Container Success',
  props<{ journalEntryContainer: JournalEntryExportContainer }>(),
);

export const CreateNewExportContainerFail = createAction(
  '[Journal Entries API] Create New Journal Entries Export Container Fail',
  props<{ error: any }>(),
);

export const GetExportContainerCsv = createAction(
  '[Journal Entries API] Get Journal Entries Export Container CSV',
  props<{ refObjectId: number; containerId: number }>(),
);

export const GetExportContainerCsvSuccess = createAction(
  '[Journal Entries API] Get Journal Entries Export Container CSV Success',
  props<{
    csv: string;
    filename?: string;
    journalEntryContainer: JournalEntryExportContainer;
  }>(),
);

export const GetExportContainerCsvFail = createAction(
  '[Journal Entries API] Get Journal Entries Export Container CSV Fail',
  props<{ error: any }>(),
);

export const SaveExportContainerCsvSuccess = createAction(
  '[Journal Entries API] Save Journal Entries Export Container CSV Success',
);

export const SaveExportContainerCsv = createAction(
  '[Journal Entries API] Save Journal Entries Export Container CSV',
  props<{ journalEntryContainer }>(),
);

export const SaveExportContainerCsvFail = createAction(
  '[Journal Entries API] Save Journal Entries Export Container CSV Fail',
  props<{ error: any }>(),
);

export const UpdateJournalEntries = createAction(
  '[Journal Entries API] Update Journal Entries',
  props<{ journalEntries: JournalEntry[] }>(),
);

export const UpdateJournalEntriesSuccess = createAction(
  '[Journal Entries API] Update Journal Entries Success',
  props<{ journalEntries: JournalEntry[] }>(),
);

export const UpdateJournalEntriesFail = createAction(
  '[Journal Entries API] Update Journal Entries Fail',
  props<{ error: any }>(),
);

export const JournalEntriesActions = {
  JournalEntriesLoad,
  JournalEntriesLoadSuccess,
  JournalEntriesLoadFail,
  UpdateJournalEntry,
  UpdateJournalEntrySuccess,
  UpdateJournalEntryFail,
  DeleteJournalEntries,
  CreateNewJournalEntries,
  UpdateJournalEntries,
  UpdateJournalEntriesSuccess,
  UpdateJournalEntriesFail,
  LoadExportContainers,
  LoadExportContainersSuccess,
  LoadExportContainersFail,
  CreateNewExportContainer,
  CreateNewExportContainerSuccess,
  CreateNewExportContainerFail,
  GetExportContainerCsvSuccess,
  GetExportContainerCsvFail,
  SaveExportContainerCsvSuccess,
  SaveExportContainerCsvFail,
  SaveExportContainerCsv,
};
