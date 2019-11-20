import { createFeatureSelector, createSelector } from '@ngrx/store';
import { InfoUnitCommentsState } from './info-unit-comment.reducer';

export const getInfoUnitCommentsState = createFeatureSelector<InfoUnitCommentsState>(
  'infoUnitComments'
);

export const getIsLoading = createSelector(
  getInfoUnitCommentsState,
  state => state.isLoading
);

export const getIsCreating = createSelector(
  getInfoUnitCommentsState,
  state => state.isCreating
);

export const getIsDeleting = createSelector(
  getInfoUnitCommentsState,
  state => state.isDeleting
);

export const getIsBusy = createSelector(
  [getIsLoading, getIsCreating, getIsDeleting],
  (isLoading, isCreating, isDeleting) => isLoading || isCreating || isDeleting
);

export const getComments = createSelector(
  getInfoUnitCommentsState,
  state => state.comments
);

export const getErrorMessage = createSelector(
  getInfoUnitCommentsState,
  state => state.errorMessage
);
