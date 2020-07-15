import {createAction, props} from '@ngrx/store';
import {JournalEntry} from '@app/core/models';

export const JournalEntriesLoad = createAction(
  '[Journal Entries API] Load JournalEntries'
);

export const JournalEntriesLoadSuccess = createAction(
  '[Journal Entries API] Load JournalEntries Success',
  props<{ journalEntries: JournalEntry[] }>()
);

export const JournalEntriesLoadFail = createAction(
  '[Journal Entries API] Load JournalEntries Fail',
  props<{ error: any }>()
);

export const UpdateJournalEntry = createAction(
  '[Journal Entries API] Update Journal Entry',
  props<{ journalEntry: Partial<JournalEntry> }>()
);

export const UpdateJournalEntrySuccess = createAction(
  '[Journal Entries API] Update Journal Entry Success',
  props<{ journalEntry: JournalEntry }>()
);

export const UpdateJournalEntryFail = createAction(
  '[Journal Entries API] Update Journal Entry Fail',
  props<{ error: any }>()
);

export const DeleteJournalEntries = createAction(
  '[Journal Entries API] Delete Journal Entries',
  props<{ entryIds: number[] }>()
);

export const CreateNewJournalEntries = createAction(
  '[Journal Entries API] Create New Journal Entries',
  props<{ journalEntries: JournalEntry[] }>()
);

export const UpdateJournalEntries = createAction(
  '[Journal Entries API] Update Journal Entries',
  props<{ journalEntries: JournalEntry[] }>()
);

export const UpdateJournalEntriesSuccess = createAction(
  '[Journal Entries API] Update Journal Entries Success',
  props<{ journalEntries: JournalEntry[] }>()
);

export const UpdateJournalEntriesFail = createAction(
  '[Journal Entries API] Update Journal Entries Fail',
  props<{ error: any }>()
);

export const JournalEntriesActions = {
  JournalEntriesLoad, JournalEntriesLoadSuccess, JournalEntriesLoadFail,
  UpdateJournalEntry, UpdateJournalEntrySuccess, UpdateJournalEntryFail,
  DeleteJournalEntries, CreateNewJournalEntries, UpdateJournalEntries,
  UpdateJournalEntriesSuccess, UpdateJournalEntriesFail
};
