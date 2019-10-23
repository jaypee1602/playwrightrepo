import {createAction, props} from '@ngrx/store';
import {Account, InformationUnit} from '@app/core/models';

export const loadInformationUnits = createAction(
  '[UnifiedProcessView] fetch Info units '
);

export const loadInformationUnitsSuccess = createAction(
  '[UnifiedProcessView] fetch Info units success',
  props<{ infoUnitsIds: number[] }>()
);

export const selectInformationUnit = createAction(
  '[UnifiedProcessView] select infoUnit',
  props<{ id: number }>()
);

export const selectNextInformationUnit = createAction(
  '[UnifiedProcessView] select next infoUnit',
  props<{ order: -1 | 1 }>()
);

export const deleteInformationUnitSuccess = createAction(
  '[UnifiedProcessView] after infoUnit deleted',
  props<{ id: number }>()
);

export const loadJournalEntries = createAction(
  '[UnifiedProcessView] Fetch Journal Entries',
  props<{ infoUnitId: number }>()
);

export const loadJournalEntriesSuccess = createAction(
  '[UnifiedProcessView] Fetch Journal Entries Successfully',
  props<{ journalEntries: any[] }>()
);

export const loadJournalEntriesFail = createAction(
  '[UnifiedProcessView] Fetch Journal Entries Failed',
  props<{ error: any }>()
);

export const clearJournalEntries = createAction(
  '[UnifiedProcessView] Clear Journal Entries'
);

export const deleteJournalEntry = createAction(
  '[UnifiedProcessView] Delete Journal Entry',
  props<{ entryId: number, infoUnitId: number }>()
);

export const loadAccounts = createAction(
  '[UnifiedProcessView] Fetch Accounts',
  props<{ refObjectId: number }>()
);

export const loadAccountsSuccess = createAction(
  '[UnifiedProcessView] Fetch Accounts Successfully',
  props<{ accounts: Account[] }>()
);

export const loadAccountsFail = createAction(
  '[UnifiedProcessView] Fetch Accounts Failed',
  props<{ error: any }>()
);

export const clearAccounts = createAction(
  '[UnifiedProcessView] Clear Accounts'
);

export const setCopyDetailsForm = createAction(
  '[UnifiedProcessView] Set Copy Details Form',
  props<{ detailsForm: any }>()
);

export const clearCopyDetailsForm = createAction(
  '[UnifiedProcessView] Clear Copy Details Form'
);
