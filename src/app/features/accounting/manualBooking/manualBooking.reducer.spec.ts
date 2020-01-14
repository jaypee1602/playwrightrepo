import {reducer, initialState} from './manualBooking.reducer';
import {
  addManualBooking,
  addManualBookingSuccess,
  addManualBookingError,
  getAccountsByRefObject,
  getAccountsByRefObjectSuccess,
  getAccountsByRefObjectError,
  getJournalEntriesByRefObjectSuccess,
  deleteJournalEntryByIdSuccess,
  getJournalEntriesByRefObjectError
} from './manualBooking.actions';
import {generateMockJournalEntries, generateMockJournalEntry} from '@app/core/models/journalEntry.model';
import {generateMockAccounts} from '@app/core/models/account.model';

describe('ManualBooking Reducer', () => {

  const entry = generateMockJournalEntry();
  const journalEntries = generateMockJournalEntries();
  const accounts = generateMockAccounts();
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
      const action = addManualBooking({entry, refObjectId});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isCreating: true
      });
    });
  });

  describe('[manualBooking] add manual booking entry success', () => {
    it('should toggle isCreating in state', () => {
      const action = addManualBookingSuccess();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isCreating: false
      });
    });
  });

  describe('[manualBooking] add manual booking entry error', () => {
    it('should add errorMessage to state', () => {
      const action = addManualBookingError({error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error,
        isCreating: false
      });
    });
  });

  describe('[manualBooking] get accounts on ref object select', () => {
    it('should toggle isLoadingAccounts in state, clear accounts', () => {
      const action = getAccountsByRefObject({refObjectId});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        accounts: [],
        isLoadingAccounts: true
      });
    });
  });

  describe('[manualBooking] get accounts on ref object select success', () => {
    it('should toggle isLoadingAccounts in state, add accounts', () => {
      const action = getAccountsByRefObjectSuccess({accounts});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        accounts: accounts.filter(account => !!account.upvAccount),
        isLoadingAccounts: false
      });
    });
  });

  describe('[manualBooking] get accounts on ref object select error', () => {
    it('should toggle isLoadingAccounts in state', () => {
      const action = getAccountsByRefObjectError({error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error,
        isLoadingAccounts: false
      });
    });
  });

  describe('[manualBooking] get journal entries on ref object select success', () => {
    it('should add journal entries to state', () => {
      const action = getJournalEntriesByRefObjectSuccess({journalEntries});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        journalEntries,
        isLoading: false
      });
    });
  });

  describe('[manualBooking] delete journal entry by entry id success', () => {
    it('should delete journal entry from state', () => {
      const action = deleteJournalEntryByIdSuccess({ entryId: entry.id});
      const state = {...initialState, journalEntries: [entry]};
      const result = reducer(state, action);

      expect(result).toEqual({
        ...state,
        journalEntries: [],
        isLoading: false
      });
    });
  });

  describe('[manualBooking] get journal entries on ref object select error', () => {
    it('should toggle isLoading in state', () => {
      const action = getJournalEntriesByRefObjectError({error});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: error,
        isLoading: false
      });
    });
  });
});
