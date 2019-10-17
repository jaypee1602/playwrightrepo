import {Action, createReducer, on} from '@ngrx/store';
import * as AuthActions from './auth.actions';


export interface AuthState {
  isLoggedIn: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  token: string | null;
  redirectUrl: string | null;
}

export const initialState: AuthState = {
  isLoggedIn: false,
  isLoading: false,
  errorMessage: null,
  token: null,
  redirectUrl: null
};

const authReducer = createReducer(
  initialState,
  on(AuthActions.loginStart, state => ({...state, isLoading: true, errorMessage: null})),
  on(AuthActions.loginSuccess, state => ({...state, isLoading: false})),
  on(AuthActions.loginFailure, state => (
    {...state, token: null, isLoggedIn: false, isLoading: false, errorMessage: 'Incorrect email and/or password.'})
  ),
  on(AuthActions.authSuccess, (state, {token}) => ({...state, token, isLoggedIn: true})),
  on(AuthActions.loginRedirect, (state, {redirectUrl}) => ({...state, redirectUrl})),
  on(AuthActions.logout, () => initialState)
);

export function reducer(state: AuthState | undefined, action: Action) {
  return authReducer(state, action);
}
