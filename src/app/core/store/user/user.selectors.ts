import {createFeatureSelector, createSelector} from '@ngrx/store';
import {UserState} from './user.reducer';

export const selectUserState = createFeatureSelector<UserState>(
  'user'
);

export const getMyUserIsLoading = createSelector(
  selectUserState,
  authState => authState.myUserIsLoading
);

export const getMyUser = createSelector(
  selectUserState,
  authState => authState.myUser
);
