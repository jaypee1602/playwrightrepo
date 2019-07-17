import {
  createSelector,
  createFeatureSelector,
  combineReducers,
  Action,
} from '@ngrx/store';
import { CategoriesActions, CategoriesReducer, CategoriesState, CategoriesEffects } from './categories';
import { RefObjActions, RefObjectsReducer, RefObjectsState, RefObjEffects } from './refObjects';
import { InfoUnitsActions, InfoUnitsReducer, InfoUnitsState, InfoUnitsEffects } from './infoUnits';
import { PartnersActions, PartnersReducer, PartnersState, PartnersEffects } from './partners';

export interface EntityState {
  category: CategoriesState;
  refObjects: RefObjectsState;
  infoUnits: InfoUnitsState;
  partners: PartnersState
}

export function EntityReducer(state: EntityState, action: Action) {
  return combineReducers({
    category: CategoriesReducer,
    refObjects: RefObjectsReducer,
    infoUnits: InfoUnitsReducer,
    partners: PartnersReducer
  })(state, action);
}

export const EntityEffects = [
    CategoriesEffects,
    RefObjEffects,
    InfoUnitsEffects,
    PartnersEffects
];

export const EntityActions = {
    CategoriesActions,
    RefObjActions,
    InfoUnitsActions,
    PartnersActions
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
  getCategiesEntities,
  getCategiesIds,
  (entities, ids) => ids.map(id => entities[id])
);


//--- RefObjects ---
export const getRefObjectsState = createSelector(getEntityState,(state: EntityState) => state.refObjects);
export const getRefObjectsIds = createSelector(getRefObjectsState, getIds);
export const getRefObjectsEntities = createSelector(getRefObjectsState, getEntities);
//[WIP] use adapter.getSelectors(getBookEntitiesState);
export const getRefObjectsAll = createSelector(
  getRefObjectsEntities,
  getRefObjectsIds,
  (entities, ids) => ids.map(id => entities[id])
);


//--- Infounits ---
export const getInfoUnitsState = createSelector(getEntityState,(state: EntityState) => state.infoUnits);

export const getInfoUnitsIds = createSelector(getInfoUnitsState, getIds);
export const getInfoUnitsEntities = createSelector(getInfoUnitsState, getEntities);

export const getInfounitsAll = createSelector(
  getInfoUnitsEntities,
  getInfoUnitsIds,
  (entities, ids) => ids.map(id => entities[id])
);



//--- Infounits ---
export const getPartnersState = createSelector(getEntityState,(state: EntityState) => state.partners);

export const getPartnersIds = createSelector(getPartnersState, getIds);
export const getPartnersEntities = createSelector(getPartnersState, getEntities);

export const getPartner = id => createSelector(
  getPartnersEntities,
  entities => entities[id]
);

export const getPartnersAll = createSelector(
  getPartnersEntities,
  getPartnersIds,
  (entities, ids) => ids.map(id => entities[id])
);

