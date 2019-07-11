import {
  ActionReducer,
  ActionReducerMap,
  MetaReducer
} from '@ngrx/store';
import { environment } from '../../../environments/environment';

import * as auth from './auth';
import * as workspace from './workspace';
import * as refObjects from './refObjects';
import * as categories from './categories';
import * as app from './app';
import * as informationUnits from './informationUnits';
import * as unifiedProcessView from './unifiedProcessView';

export interface State {
  auth: auth.AuthState;
  workspace: workspace.WorkspaceState;
  refObjects: refObjects.refObjectsState;
  categories: categories.CategoriesState;
  informationUnits: informationUnits.InformationUnitsState,
  unifiedProcessView: unifiedProcessView.UnifiedProcessViewState
}

export const reducers: ActionReducerMap<State> = {
  auth: auth.reducer,
  workspace: workspace.reducer,
  refObjects: refObjects.reducer,
  categories: categories.reducer,
  informationUnits: informationUnits.reducer,
  unifiedProcessView: unifiedProcessView.reducer
};

// console.log all actions
export function debug(reducer: ActionReducer<any>): ActionReducer<any> {
  return (state: State, action: any) => {
    console.log('state', state);
    console.log('action', action);
    return reducer(state, action);
  };
}

export const metaReducers: MetaReducer<State>[] = !environment.production
  ? [debug]
  : [];

export const effects = [
  app.AppEffects,
  auth.AuthEffects,
  workspace.WorkspaceEffects,
  refObjects.RefObjectsEffects,
  categories.CategoriesEffects,
  informationUnits.InformationUnitsEffects,
  unifiedProcessView.UnifiedProcessViewEffects
];
