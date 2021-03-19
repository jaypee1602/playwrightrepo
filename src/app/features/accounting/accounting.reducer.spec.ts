import {
  generateMockJournalEntries,
  generateMockJournalEntry,
  JournalEntrySourceType,
} from '@app/core/models';
import { reducer, initialState } from './accounting.reducer';
import {
  addManualBooking,
  addManualBookingSuccess,
  addManualBookingError,
  getJournalEntriesByRefObjectSuccess,
  deleteJournalEntrySuccess,
  getJournalEntriesByRefObjectError,
} from './accounting.actions';

describe('ManualBooking Reducer', () => {
  const entry = generateMockJournalEntry(JournalEntrySourceType.MANUAL_BOOKING);
  const journalEntries = generateMockJournalEntries(
    JournalEntrySourceType.MANUAL_BOOKING,
  );
  const refObjectId = 1;
  const error = new Error();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[manualBooking] add manual booking entry', () => {
    it('should toggle isCreating in state', () => {
      const action = addManualBooking({ entry, refObjectId });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isCreating: true,
      });
    });
  });

  describe('[manualBooking] add manual booking entry success', () => {
    it('should toggle isCreating in state', () => {
      const action = addManualBookingSuccess({ successMessage: 'success' });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isCreating: false,
      });
    });
  });

  describe('[manualBooking] add manual booking entry error', () => {
    it('should add errorMessage to state', () => {
      const action = addManualBookingError({ error });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error,
        isCreating: false,
      });
    });
  });

  describe('[manualBooking] get journal entries on ref object select success', () => {
    it('should add journal entries to state', () => {
      const action = getJournalEntriesByRefObjectSuccess({ journalEntries });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        journalEntries,
        isLoading: false,
      });
    });
  });

  describe('[Accounting] delete journal entry success', () => {
    it('should delete journal entry from state', () => {
      const action = deleteJournalEntrySuccess({ entryId: entry.id });
      const state = { ...initialState, journalEntries: [entry] };
      const result = reducer(state, action);

      expect(result).toEqual({
        ...state,
        journalEntries: [],
        isLoading: false,
      });
    });
  });

  describe('[manualBooking] get journal entries on ref object select error', () => {
    it('should toggle isLoading in state', () => {
      const action = getJournalEntriesByRefObjectError({ error });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error,
        isLoading: false,
      });
    });
  });
});
