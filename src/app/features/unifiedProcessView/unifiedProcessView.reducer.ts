import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './unifiedProcessView.actions';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: number;
  previewMode: boolean;
  isLoading: boolean;
  infoUnitsIds: number[];
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  previewMode: false,
  isLoading: false,
  infoUnitsIds: []
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, {id}) => ({...state, selectedInfoUnitId: id})),
  on(actions.loadInformationUnits, (state) => ({...state, errorMessage: null, isLoading: true})),
  on(actions.loadInformationUnitsSuccess, (state, {infoUnitsIds}) => ({...state, infoUnitsIds, isLoading: false})),
  on(actions.deleteInformationUnitSuccess, (state, {id}) => (
    {
      ...state,
      infoUnitsIds: state.infoUnitsIds.filter(infoUnitId => infoUnitId !== id )
    }
  )),
);

export function reducer(state: UnifiedProcessViewState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
