import { Action, createReducer, on } from '@ngrx/store';
import { InformationUnit } from '@app/core/models';
import { InfoUnitsActions } from './infoUnits.actions';

export interface InfoUnitsState {
  entities: { [key: string]: InformationUnit };
  ids: string[]
}

export const initialState: InfoUnitsState = {
  entities: {},
  ids: []
};

const reducer = createReducer(
  initialState,
  on(InfoUnitsActions.InfoUnitsLoadSuccess, (state, { infoUnits } ) => (
    {
      ...state,
      ids: infoUnits.map(item => item.id),
      entities: arrToMap(infoUnits)
    }
  )),
);

export function InfoUnitsReducer(state: InfoUnitsState, action: Action) {
  return reducer(state, action);
}

//[WIP] use ngrx/entity
function arrToMap(arr){
  return arr.reduce((acc, i) => {
    acc[i.id] = i;
    return acc;
  }, {});
}

