import { Action, createReducer, on } from '@ngrx/store';
import { User, UserRights, UserSettings } from '@app/shared/models';
import * as UserActions from './my-user.actions';

export interface MyUserState {
  isUserLoading: boolean;
  user: User;
  userRights: UserRights;
  isUserRightsLoading: boolean;
  userSettings: UserSettings;
  isUserSettingsLoading: boolean;
}

export const initialState: MyUserState = {
  isUserLoading: false,
  user: null,
  userRights: null,
  isUserRightsLoading: false,
  userSettings: null,
  isUserSettingsLoading: false,
};

const MyUserReducer = createReducer(
  initialState,
  on(UserActions.MyUserLoad, (state) => ({ ...state, isUserLoading: true })),
  on(UserActions.MyUserLoadSuccess, (state, { user }) => ({
    ...state,
    user,
    isUserLoading: false,
  })),
  on(UserActions.MyUserLoadFail, (state) => ({ ...state, isUserLoading: false })),
  on(UserActions.MyUserSettingsLoad, UserActions.MyUserSettingsUpdate, (state) => ({
    ...state,
    isUserSettingsLoading: true,
  })),
  on(
    UserActions.MyUserSettingsLoadSuccess,
    UserActions.MyUserSettingsUpdateSuccess,
    (state, { userSettings }) => ({
      ...state,
      userSettings,
      isUserSettingsLoading: false,
    }),
  ),
  on(UserActions.MyUserSettingsLoadFail, UserActions.MyUserSettingsUpdateFail, (state) => ({
    ...state,
    isUserSettingsLoading: false,
  })),
  on(UserActions.MyUserRightsLoad, (state) => ({ ...state, isUserRightsLoading: true })),
  on(UserActions.MyUserRightsLoadSuccess, (state, { userRights }) => ({
    ...state,
    userRights,
    isUserRightsLoading: false,
  })),
  on(UserActions.MyUserRightsLoadFail, (state) => ({ ...state, isUserRightsLoading: false })),
);

export function reducer(state: MyUserState | undefined, action: Action): MyUserState {
  return MyUserReducer(state, action);
}
