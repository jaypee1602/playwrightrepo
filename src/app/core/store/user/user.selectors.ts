import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  USER_ADMIN,
  REFOBJECT_ADMIN,
  RIGHTS_FOR_FILE_UPLOAD,
} from '@app/constants';
import { UserState } from './user.reducer';

export const selectUserState = createFeatureSelector<UserState>('user');

export const getMyUserIsLoading = createSelector(
  selectUserState,
  (authState) => authState.myUserIsLoading,
);

export const getMyUser = createSelector(
  selectUserState,
  (authState) => authState.myUser,
);

export const getUserRightsIsLoading = createSelector(
  selectUserState,
  (authState) => authState.isUserRightsLoading,
);

export const getUserRights = createSelector(
  selectUserState,
  (authState) => authState.userRights,
);

export const getUserSettingsIsLoading = createSelector(
  selectUserState,
  (authState) => authState.isUserSettingsLoading,
);

export const getUserSettings = createSelector(
  selectUserState,
  (authState) => authState.userSettings,
);

export const canUpload = createSelector(
  selectUserState,
  (authState) =>
    authState.userRights &&
    authState.userRights.refObjectRights.some((item) =>
      item.permissions.some((permission: any) =>
        RIGHTS_FOR_FILE_UPLOAD.includes(permission),
      ),
    ),
);

export const isUserAdmin = createSelector(
  selectUserState,
  (authState) =>
    authState.userRights && authState.userRights.roles.includes(USER_ADMIN),
);

export const isRefObjectAdmin = createSelector(
  selectUserState,
  (authState) =>
    authState.userRights &&
    authState.userRights.roles.includes(REFOBJECT_ADMIN),
);
