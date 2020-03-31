import {Action, createReducer, on} from '@ngrx/store';
import * as UserActions from './user.actions';
import {User, UserRights} from '../../models';

export interface UserState {
  myUserIsLoading: boolean;
  myUser: User;
  userRights: UserRights;
  isUserRightsLoading: boolean;
}

export const initialState: UserState = {
  myUserIsLoading: false,
  myUser: null,
  userRights: null,
  isUserRightsLoading: false,
};

const UserReducer = createReducer(
  initialState,
  on(UserActions.MyUserLoad, state => ({...state, myUserIsLoading: true})),
  on(UserActions.MyUserLoadSuccess, (state, {user}) =>
    ({...state, myUser: user, myUserIsLoading: false})
  ),
  on(UserActions.MyUserLoadFail, state => ({...state, myUserIsLoading: false})),
  on(UserActions.UserRightsLoad, state => ({...state, isUserRightsLoading: true})),
  on(UserActions.UserRightsLoadSuccess, (state, {userRights}) =>
    ({...state, userRights, isUserRightsLoading: false})
  ),
  on(UserActions.UserRightsLoadFail, state => ({...state, isUserRightsLoading: false})),
);

export function reducer(state: UserState | undefined, action: Action) {
  return UserReducer(state, action);
}
