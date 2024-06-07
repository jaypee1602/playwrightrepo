import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EntityState } from '@app/shared/models';
import { UsersSelectors } from '@app/store/entities/users/users.reducer';

export const getEntityState = createFeatureSelector<EntityState>('entity');

export const getUsersState = createSelector(getEntityState, (state: EntityState) => state.users);

export const getUsersAll = createSelector(getUsersState, UsersSelectors.selectAll);
export const getUsersIsLoading = createSelector(getUsersState, (state) => state.isLoading);
export const userUpdateLoading = createSelector(getUsersState, (state) => state.isUserUpdateLoading);

export const getUsersRights = createSelector(getUsersState, (state) => state.usersRights);
export const getUserRightsById = (id) =>
  createSelector(getUsersRights, (usersRights) => usersRights.find((userRight) => userRight.userId === id));
export const getRightsIsLoading = createSelector(getUsersState, (state) => state.isRightsLoading);

export const selectUserRightsUpdatedSuccessfully = createSelector(
  getUsersState,
  (state) => state?.selectUserRightsUpdatedSuccessfully,
);

export const getUserEmailExists = ({ email, id }) =>
  createSelector(
    getUsersAll,
    (users) => !!users.find((user) => user.email && email && user.email === email && user.id !== id),
  );
