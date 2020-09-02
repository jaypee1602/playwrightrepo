import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './unifiedProcessView.actions';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: number;
  selectedMultipleInfoUnitIds: number[];
  previewMode: boolean;
  isLoading: boolean;
  infoUnitsIds: number[];
  journalEntries: any[] | null;
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  selectedMultipleInfoUnitIds: [],
  previewMode: false,
  isLoading: false,
  infoUnitsIds: [],
  journalEntries: null,
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, {id}) => (
    {...state, selectedInfoUnitId: id, selectedMultipleInfoUnitIds: [], journalEntries: null})
  ),
  on(actions.selectMultipleInformationUnits, (state, {id}) => (
    {
      ...state,
      journalEntries: null,
      selectedMultipleInfoUnitIds: [...state.selectedMultipleInfoUnitIds, id],
    })
  ),
  on(actions.loadInformationUnits, state => ({...state, isLoading: true})),
  on(actions.loadInformationUnitsSuccess, (state, {infoUnitsIds}) => ({...state, infoUnitsIds, isLoading: false})),
  on(actions.deleteInformationUnitSuccess, (state, {id}) => (
    {
      ...state,
      selectedMultipleInfoUnitIds: [],
      infoUnitsIds: state.infoUnitsIds.filter(infoUnitId => infoUnitId !== id)
    }
  )),
  on(actions.loadJournalEntriesSuccess, (state, {journalEntries}) => ({
    ...state,
    journalEntries: journalEntries.filter(entry => entry.sourceType === 'UPV')
  })),
  on(actions.clearJournalEntries, state => ({...state, journalEntries: null })),
  on(actions.deleteJournalEntry, (state, {entryId}) => ({
    ...state,
    journalEntries: state.journalEntries.filter(entry => entry.id !== entryId)
  })),
);

export function reducer(state: UnifiedProcessViewState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
