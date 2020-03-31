import {createFeatureSelector, createSelector} from '@ngrx/store';
import {UserState} from './user.reducer';
import {USER_ADMIN, USER_UPLOAD_PERMISSIONS_LIST} from '@app/constants';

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

export const getUserRightsIsLoading = createSelector(
  selectUserState,
  authState => authState.isUserRightsLoading
);

export const getUserRights = createSelector(
  selectUserState,
  authState => authState.userRights
);

export const canUpload = createSelector(
  selectUserState,
  authState => authState.userRights && authState.userRights.refObjectRights
    .some(item => item.permissions.some((permission: any) => USER_UPLOAD_PERMISSIONS_LIST.includes(permission)))
);

export const isUserAdmin = createSelector(
  selectUserState,
  authState => authState.userRights && authState.userRights.roles.includes(USER_ADMIN)
);
