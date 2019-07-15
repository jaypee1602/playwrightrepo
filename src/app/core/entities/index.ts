import {
  createSelector,
  createFeatureSelector,
  combineReducers,
  Action,
} from '@ngrx/store';
import { CategoriesActions, CategoriesReducer, CategoriesState, CategoriesEffects } from './categories';
import { RefObjActions, RefObjectsReducer, RefObjectsState, RefObjEffects } from './refObjects';
import { InfoUnitsActions, InfoUnitsReducer, InfoUnitsState, InfoUnitsEffects } from './infoUnits';

export interface EntityState {
  category: CategoriesState;
  refObjects: RefObjectsState;
  infoUnits: InfoUnitsState
}

export function EntityReducer(state: EntityState, action: Action) {
  return combineReducers({
    category: CategoriesReducer,
    refObjects: RefObjectsReducer,
    infoUnits: InfoUnitsReducer
  })(state, action);
}

export const EntityEffects = [
    CategoriesEffects,
    RefObjEffects,
    InfoUnitsEffects
];

export const EntityActions = {
    CategoriesActions,
    RefObjActions,
    InfoUnitsActions
};

export const getEntities = (state) => state.entities;
export const getIds = (state) => state.ids;

export const getEntityState = createFeatureSelector<EntityState>('entity');

//--- Categories ---
export const getCategoriesState = createSelector(getEntityState,(state: EntityState) => state.category);

export const getCategiesIds = createSelector(getCategoriesState, getIds);
export const getCategiesEntities = createSelector(getCategoriesState, getEntities);
//[WIP] use adapter.getSelectors(getBookEntitiesState);
export const getCategiesAll = createSelector(
  getCategiesIds,
  getCategiesEntities,
  (ids, entities) => ids.map(id => entities[id])
);


//--- RefObjects ---
export const getRefObjectsState = createSelector(getEntityState,(state: EntityState) => state.refObjects);


//--- Infounits ---
export const getInfoUnitsState = createSelector(getEntityState,(state: EntityState) => state.infoUnits);

export const getInfoUnitsIds = createSelector(getInfoUnitsState, getIds);
export const getInfoUnitsEntities = createSelector(getInfoUnitsState, getEntities);

export const getInfounitsAll = createSelector(
  getInfoUnitsIds,
  getInfoUnitsEntities,
  (ids, entities) => ids.map(id => entities[id])
);
