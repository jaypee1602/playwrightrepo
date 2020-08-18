import {Action, createReducer, on} from '@ngrx/store';
import * as actions from './task-manager.actions';
import {InformationUnit} from '@app/core/models';

export interface TaskManagerState {
  infoUnits: InformationUnit[];
  isLoadingInfoUnits: boolean;
}

export const initialState: TaskManagerState = {
  infoUnits: [],
  isLoadingInfoUnits: false,
};

const taskManagerReducer = createReducer(
  initialState,
  on(actions.loadInformationUnits, state => ({...state, isLoadingInfoUnits: true})),
  on(actions.loadInformationUnitsSuccess, (state, {infoUnits}) => ({...state, infoUnits, isLoadingInfoUnits: false})),
  on(actions.loadInformationUnitsFail, state => ({...state, isLoadingInfoUnits: false})),
);

export function reducer(state: TaskManagerState, action: Action) {
  return taskManagerReducer(state, action);
}
