import { Action, createReducer, on } from '@ngrx/store';
import { InformationUnit } from '../../models/informationUnit.model';
import * as actions from './unifiedProcessView.actions';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: string;
  previewMode: boolean;
  infoUnitsIds: string[];
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  previewMode: false,
  infoUnitsIds: []
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, { id }) => ({ ...state, selectedInfoUnitId: id.toString() })),
  on(actions.loadInformationUnits, (state) => ({ ...state, isLoading: true })),
  on(actions.loadInformationUnitsSuccess, (state, { infoUnitsIds }) => ({ ...state, infoUnitsIds, isLoading: false }))
);

export function reducer(state: UnifiedProcessViewState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
