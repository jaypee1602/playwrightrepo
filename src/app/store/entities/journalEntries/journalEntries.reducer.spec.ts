import { generateMockJournalEntries, generateMockJournalEntry, JournalEntryStatus } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { JournalEntriesReducer, initialState } from './journalEntries.reducer';
import { JournalEntriesActions } from './journalEntries.actions';

describe('JournalEntries Reducer', () => {
  const journalEntries = generateMockJournalEntries();
  const journalEntry = generateMockJournalEntry();
  const updatedJournalEntry = {
    ...journalEntry,
    status: JournalEntryStatus.REVIEWED,
  };
  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = JournalEntriesReducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Journal Entries API] Load JournalEntries', () => {
    it('should toggle isLoading in state', () => {
      const action = JournalEntriesActions.JournalEntriesLoad({});
      const result = JournalEntriesReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true,
      });
    });
  });

  describe('[Journal Entries API] Load JournalEntries Success', () => {
    it('should load journal entries to state', () => {
      const action = JournalEntriesActions.JournalEntriesLoadSuccess({
        journalEntries,
      });
      const result = JournalEntriesReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        entities: journalEntries.reduce(
          (entityMap, item) => ({
            ...entityMap,
            [item.id]: item,
          }),
          {},
        ),
        ids: journalEntries.map((item) => item.id),
        isLoading: false,
        pageable: undefined,
        groupedByDate: [{ date: undefined, pageable: undefined }],
      });
    });
  });

  describe('[Journal Entries API] Load JournalEntries Fail', () => {
    it('should toggle isLoading in state on error', () => {
      const action = JournalEntriesActions.JournalEntriesLoadFail({ error });
      const result = JournalEntriesReducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false,
      });
    });
  });

  describe('[Journal Entries API] Update JournalEntries Success', () => {
    it('should update journal entry in state', () => {
      const action = JournalEntriesActions.UpdateJournalEntrySuccess({
        journalEntry: updatedJournalEntry,
      });

      const state = JournalEntriesReducer(
        initialState,
        JournalEntriesActions.UpdateJournalEntrySuccess({ journalEntry }),
      );
      expect(state).toEqual({
        ...initialState,
        entities: {
          [journalEntry.id]: journalEntry,
        },
        ids: [journalEntry.id],
      });

      const result = JournalEntriesReducer(state, action);
      expect(result).toEqual({
        ...state,
        entities: {
          ...state.entities,
          [updatedJournalEntry.id]: updatedJournalEntry,
        },
        ids: [...state.ids],
      });
    });
  });
});
