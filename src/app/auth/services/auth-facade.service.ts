import { Injectable } from '@angular/core';

import { Store } from '@ngrx/store';
import { authSuccess, logout } from '@app/store/auth/auth.actions';
import { Actions, ofType } from '@ngrx/effects';
import * as fromAuth from '../../store/auth';
import * as AuthActions from '../../store/auth/auth.actions';

@Injectable({
  providedIn: 'root',
})
export class AuthFacadeService {
  constructor(
    private actions$: Actions,
    private store: Store<fromAuth.AuthState>,
  ) {}

  public logout$ = this.actions$.pipe(ofType(AuthActions.logout));

  public logoutUser(): void {
    this.store.dispatch(logout());
  }

  isTokenExpired(token) {
    const expiry = JSON.parse(atob(token.split('.')[1])).exp;
    return Math.floor(new Date().getTime() / 1000) >= expiry;
  }

  public authorizationUser(token: string): void {
    this.store.dispatch(authSuccess({ token }));
  }
}
