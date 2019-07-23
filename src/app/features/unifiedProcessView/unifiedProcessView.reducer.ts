import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './unifiedProcessView.actions';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: string;
  previewMode: boolean;
  isLoading: boolean;
  errorMessage: string;
  infoUnitsIds: string[];
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  previewMode: false,
  isLoading: false,
  errorMessage: '',
  infoUnitsIds: []
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, {id}) => ({...state, selectedInfoUnitId: id.toString()})),
  on(actions.loadInformationUnits, actions.uploadFile, (state) => ({...state, errorMessage: null, isLoading: true})),
  on(actions.loadInformationUnitsSuccess, (state, {infoUnitsIds}) => ({...state, infoUnitsIds, isLoading: false})),
  on(actions.deleteInformationUnitSuccess, (state, {id}) => (
    {
      ...state,
      infoUnitsIds: state.infoUnitsIds.filter(infoUnitId => infoUnitId !== id )
    }
  )),
  on(actions.uploadFileSuccess, (state) => ({...state, errorMessage: null, isLoading: false})),
  on(actions.uploadFileFail, (state, {error}) => ({...state, errorMessage: error, isLoading: false})),
);

export function reducer(state: UnifiedProcessViewState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
