import {createFeatureSelector, createSelector} from '@ngrx/store';
import { AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>(
  'auth'
);

export const selectToken = createSelector(
  selectAuthState,
  authState => authState.token
);

export const isLoggedIn = createSelector(
  selectAuthState,
  authState => authState.isLoggedIn
);

export const errorMessage = createSelector(
  selectAuthState,
  authState => authState.errorMessage
);

export const selectRedirectUrl = createSelector(
  selectAuthState,
  authState => authState.redirectUrl
);
