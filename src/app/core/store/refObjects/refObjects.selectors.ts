import { createFeatureSelector, createSelector } from '@ngrx/store';
import { RefObjectsState } from './refObjects.reducer';

export const selectRefObjectsState = createFeatureSelector<RefObjectsState>(
  'refObjects'
);

export const selectRefObjects = createSelector(
  selectRefObjectsState,
  categoriesState => categoriesState.refObject
);

export const selectRefObjectsLoaded = createSelector(
  selectRefObjects,
  refObject => refObject !== null
);


