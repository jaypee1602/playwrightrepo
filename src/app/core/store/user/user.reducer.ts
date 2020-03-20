import {Action, createReducer, on} from '@ngrx/store';
import * as UserActions from './user.actions';
import {User} from '../../models';

export interface UserState {
  myUserIsLoading: boolean;
  myUser: User;
}

export const initialState: UserState = {
  myUserIsLoading: false,
  myUser: null,
};

const UserReducer = createReducer(
  initialState,
  on(UserActions.MyUserLoad, state => ({...state, myUserIsLoading: true})),
  on(UserActions.MyUserLoadSuccess, (state, {user}) =>
    ({...state, myUser: user, myUserIsLoading: false})
  ),
  on(UserActions.MyUserLoadFail, state => ({...state, myUserIsLoading: false}))
);

export function reducer(state: UserState | undefined, action: Action) {
  return UserReducer(state, action);
}
