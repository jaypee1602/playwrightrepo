import { createAction, props } from '@ngrx/store';
import { JournalEntry } from '@app/core/models';


export const addManualBooking = createAction(
  '[manualBooking] add manual booking entry',
  props<{ entry: JournalEntry, refObjectId: number }>()
);

export const addManualBookingSuccess = createAction(
  '[manualBooking] add manual booking entry success',
  props<{ successMessage: string }>()
);

export const addManualBookingError = createAction(
  '[manualBooking] add manual booking entry error',
  props<{ error: any }>()
);

export const updateManualBooking = createAction(
  '[manualBooking] update manual booking entry',
  props<{ journalEntry: Partial<JournalEntry>, refObjectId: number }>()
);

export const updateManualBookingSuccess = createAction(
  '[manualBooking] update manual booking entry success',
  props<{ journalEntry: JournalEntry, successMessage: string }>()
);

export const updateManualBookingError = createAction(
  '[manualBooking] add manual booking entry error',
  props<{ error: any }>()
);

export const deleteJournalEntryById = createAction(
  '[manualBooking] delete journal entry by entry id',
  props<{ entryId: number, resolve: (success: boolean) => void }>()
);

export const deleteJournalEntryByIdSuccess = createAction(
  '[manualBooking] delete journal entry by entry id success',
  props<{ entryId: number }>()
);

export const deleteJournalEntryByIdError = createAction(
  '[manualBooking] delete journal entry by entry id error',
  props<{ error: any }>()
);

export const getJournalEntriesByRefObject = createAction(
  '[manualBooking] get journal entries on ref object select',
  props<{ refObjectId: number }>()
);

export const getJournalEntriesByRefObjectSuccess = createAction(
  '[manualBooking] get journal entries on ref object select success',
  props<{ journalEntries: JournalEntry[] }>()
);

export const getJournalEntriesByRefObjectError = createAction(
  '[manualBooking] get journal entries on ref object select error',
  props<{ error: any }>()
);
