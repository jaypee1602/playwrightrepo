import {reducer, initialState} from './unifiedProcessView.reducer';
import {
  selectInformationUnit,
  loadInformationUnits,
  loadInformationUnitsSuccess,
  deleteInformationUnitSuccess,
  loadJournalEntriesSuccess,
  clearJournalEntries,
  deleteJournalEntry,
  loadAccounts,
  loadAccountsSuccess,
  clearAccounts,
  setCopyDetailsForm,
  clearCopyDetailsForm
} from './unifiedProcessView.actions';
import {generateMockAccounts, generateMockJournalEntries} from '@app/core/models';

describe('unifiedProcessView Reducer', () => {

  const id = 1;
  const entryId = 1;
  const infoUnitsIds = [1, 2];
  const detailsForm = {property: 1}
  const journalEntries = generateMockJournalEntries();
  const accounts = generateMockAccounts();

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[UnifiedProcessView] select infoUnit', () => {
    it('should add selectedInfoUnitId to state', () => {
      const action = selectInformationUnit({id});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        selectedInfoUnitId: id,
      });
    });
  });

  describe('[UnifiedProcessView] fetch Info units', () => {
    it('should toggle isLoading in state', () => {
      const action = loadInformationUnits();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: true
      });
    });
  });

  describe('[UnifiedProcessView] fetch Info units success', () => {
    it('should toggle isLoading in state, add infoUnitsIds to state', () => {
      const action = loadInformationUnitsSuccess({infoUnitsIds});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        infoUnitsIds,
        isLoading: false
      });
    });
  });

  describe('[UnifiedProcessView] after infoUnit deleted', () => {
    it('should remove id from state', () => {
      const action = deleteInformationUnitSuccess({id});
      const state = reducer(initialState, loadInformationUnitsSuccess({infoUnitsIds}));
      expect(state).toEqual({
        ...initialState,
        infoUnitsIds,
        isLoading: false
      });

      const result = reducer(state, action);
      expect(result).toEqual({
        ...state,
        infoUnitsIds: state.infoUnitsIds.filter(infoUnitId => infoUnitId !== id)
      });
    });
  });

  describe('[UnifiedProcessView] Fetch Journal Entries Successfully', () => {
    it('should add journalEntries to state', () => {
      const action = loadJournalEntriesSuccess({journalEntries});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        journalEntries
      });
    });
  });

  describe('[UnifiedProcessView] Fetch Journal Entries Successfully', () => {
    it('should clear journalEntries in state', () => {
      const action = clearJournalEntries();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        journalEntries: null
      });
    });
  });

  describe('[UnifiedProcessView] Delete Journal Entry', () => {
    it('should remove id from state', () => {
      const action = deleteJournalEntry({entryId, infoUnitId: 1});
      const state = reducer(initialState, loadJournalEntriesSuccess({journalEntries}));
      expect(state).toEqual({
        ...initialState,
        journalEntries
      });

      const result = reducer(state, action);
      expect(result).toEqual({
        ...state,
        journalEntries: state.journalEntries.filter(entry => entry.id !== entryId)
      });
    });
  });

  describe('[UnifiedProcessView] Fetch Accounts', () => {
    it('should toggle isLoadingAccounts in state', () => {
      const action = loadAccounts({refObjectId: 1});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        accounts: [],
        isLoadingAccounts: true
      });
    });
  });

  describe('[UnifiedProcessView] Fetch Accounts Successfully', () => {
    it('should add accounts to state', () => {
      const action = loadAccountsSuccess({accounts});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        accounts: accounts.filter(account => !!account.upvAccount),
        isLoadingAccounts: false
      });
    });
  });

  describe('[UnifiedProcessView] Clear Accounts', () => {
    it('should clear accounts in state', () => {
      const action = clearAccounts();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        accounts: [],
        isLoadingAccounts: false
      });
    });
  });

  describe('[UnifiedProcessView] Set Copy Details Form', () => {
    it('should add detailsForm to state', () => {
      const action = setCopyDetailsForm({detailsForm});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        detailsForm
      });
    });
  });

  describe('[UnifiedProcessView] Clear Copy Details Form', () => {
    it('should clear detailsForm in state', () => {
      const action = clearCopyDetailsForm();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        detailsForm: null
      });
    });
  });
});
