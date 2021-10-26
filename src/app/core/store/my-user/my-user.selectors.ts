import { createFeatureSelector, createSelector } from '@ngrx/store';
import { RIGHTS_FOR_FILE_UPLOAD } from '@app/constants';
import { UserRefObjPermissionsEnum, UserRole } from '@app/core/models';
import { MyUserState } from './my-user.reducer';

export const selectMyUserState = createFeatureSelector<MyUserState>('myUser');

export const getMyUser = createSelector(selectMyUserState, (state) => state.user);

export const getMyUserIsLoading = createSelector(selectMyUserState, (state) => state.isUserLoading);

export const getMyUserRights = createSelector(selectMyUserState, (state) => state.userRights);

export const getMyUserRightsIsLoading = createSelector(
  selectMyUserState,
  (state) => state.isUserRightsLoading,
);

export const getMyUserSettings = createSelector(selectMyUserState, (state) => state.userSettings);

export const getMyUserSettingsIsLoading = createSelector(
  selectMyUserState,
  (state) => state.isUserSettingsLoading,
);

export const canUpload = createSelector(
  selectMyUserState,
  (state) =>
    state.userRights &&
    (state.userRights.roles.includes(UserRole.REFOBJECT_ADMIN) ||
      state.userRights.refObjectRights.some((item) =>
        item.permissions.some((permission: UserRefObjPermissionsEnum) =>
          RIGHTS_FOR_FILE_UPLOAD.includes(permission),
        ),
      )),
);

export const isMyUserAdmin = createSelector(
  selectMyUserState,
  (state) => state.userRights && state.userRights.roles.includes(UserRole.USER_ADMIN),
);

export const isMyUserRefObjectAdmin = createSelector(
  selectMyUserState,
  (state) => state.userRights && state.userRights.roles.includes(UserRole.REFOBJECT_ADMIN),
);
