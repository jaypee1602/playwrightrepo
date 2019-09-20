import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './unifiedProcessView.actions';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: number;
  previewMode: boolean;
  isLoading: boolean;
  infoUnitsIds: number[];
  journalEntries: any[] | null;
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  previewMode: false,
  isLoading: false,
  infoUnitsIds: [],
  journalEntries: null
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, {id}) => ({...state, selectedInfoUnitId: id})),
  on(actions.loadInformationUnits, (state) => ({...state, errorMessage: null, isLoading: true})),
  on(actions.loadInformationUnitsSuccess, (state, {infoUnitsIds}) => ({...state, infoUnitsIds, isLoading: false})),
  on(actions.deleteInformationUnitSuccess, (state, {id}) => (
    {
      ...state,
      infoUnitsIds: state.infoUnitsIds.filter(infoUnitId => infoUnitId !== id)
    }
  )),
  on(actions.loadJournalEntriesSuccess, (state, {journalEntries}) => ({...state, journalEntries})),
  on(actions.clearJournalEntries, (state) => ({...state, journalEntries: null })),
  // on(actions.deleteJournalEntry, (state, {entryId}) => (
  //   {...state,
  //     journalEntries: state.journalEntries.filter(entry => entry.id !== entryId)
  //   })),
);

export function reducer(state: UnifiedProcessViewState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
