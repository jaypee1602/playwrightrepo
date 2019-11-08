import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './unifiedProcessView.actions';
import {Account} from '@app/core/models';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: number;
  previewMode: boolean;
  isLoading: boolean;
  infoUnitsIds: number[];
  journalEntries: any[] | null;
  accounts: Account[];
  isLoadingAccounts: boolean;
  detailsForm: any;
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  previewMode: false,
  isLoading: false,
  infoUnitsIds: [],
  journalEntries: null,
  accounts: [],
  isLoadingAccounts: false,
  detailsForm: null
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, {id}) => ({...state, selectedInfoUnitId: id})),
  on(actions.loadInformationUnits, state => ({...state, isLoading: true})),
  on(actions.loadInformationUnitsSuccess, (state, {infoUnitsIds}) => ({...state, infoUnitsIds, isLoading: false})),
  on(actions.deleteInformationUnitSuccess, (state, {id}) => (
    {
      ...state,
      infoUnitsIds: state.infoUnitsIds.filter(infoUnitId => infoUnitId !== id)
    }
  )),
  on(actions.loadJournalEntriesSuccess, (state, {journalEntries}) => ({...state, journalEntries})),
  on(actions.clearJournalEntries, state => ({...state, journalEntries: null })),
  on(actions.deleteJournalEntry, (state, {entryId}) => (
    {...state,
      journalEntries: state.journalEntries.filter(entry => entry.id !== entryId)
    })),
  on(actions.loadAccounts, state => ({...state, accounts: [], isLoadingAccounts: true})),
  on(actions.loadAccountsSuccess, (state, { accounts }) => ({
    ...state,
    accounts: accounts.filter(account => !!account.upvAccount),
    isLoadingAccounts: false
  })),
  on(actions.clearAccounts, state => ({...state, accounts: [], isLoadingAccounts: false})),
  on(actions.setCopyDetailsForm, (state, {detailsForm}) => ({...state, detailsForm})),
  on(actions.clearCopyDetailsForm, state => ({...state, detailsForm: null})),
);

export function reducer(state: UnifiedProcessViewState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
