import { Action, createReducer, on } from '@ngrx/store';
import { InformationUnit } from '../../models/informationUnit.model';
import * as actions from './unifiedProcessView.actions';
import { findNextItem } from '@app/utils/array';

export interface UnifiedProcessViewState {
  selectedInfoUnitId: string;
  previewMode: boolean;
  infoUnitsIds: string[];
}

export const initialState: UnifiedProcessViewState = {
  selectedInfoUnitId: null,
  previewMode: false,
  infoUnitsIds: null
};

const unifiedProcessViewReducer = createReducer(
  initialState,
  on(actions.selectInformationUnit, (state, { id }) => ({ ...state, selectedInfoUnitId: id })),
  on(actions.selectNextInformationUnit, (state, { order=1 }) => {
    const nextId = findNextItem(state.infoUnitsIds, state.selectedInfoUnitId, order);
    return { ...state, selectedInfoUnitId: nextId };
  })
  // on(InformationUnitsActions.loadInformationUnitsSuccess,
  //   (state, { informationUnits } ) => ({ ...state, isLoading: false, informationUnits })),
);

export function reducer(state: UnifiedProcessViewState, action: Action) {
  return unifiedProcessViewReducer(state, action);
}
