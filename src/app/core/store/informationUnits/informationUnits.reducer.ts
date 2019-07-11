import { Action, createReducer, on } from '@ngrx/store';
import { InformationUnit } from '../../models/informationUnit.model';
import * as InformationUnitsActions from './informationUnits.actions';

export interface InformationUnitsState {
  informationUnits: InformationUnit[] | null;
  isLoading: boolean;
}

export const initialState: InformationUnitsState = {
  informationUnits: null,
  isLoading: false
};

const informationUnitsReducer = createReducer(
  initialState,
  on(InformationUnitsActions.loadInformationUnits, (state) => ({ ...state, isLoading: true })),
  on(InformationUnitsActions.loadInformationUnitsSuccess,
    (state, { informationUnits } ) => ({ ...state, isLoading: false, informationUnits })),
);

export function reducer(state: InformationUnitsState | undefined, action: Action) {
  return informationUnitsReducer(state, action);
}
