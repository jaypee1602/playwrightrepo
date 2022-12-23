import { Injectable } from '@angular/core';

import { Store } from '@ngrx/store';
import { authSuccess, logout } from '@app/core/store/auth/auth.actions';
import { Actions, ofType } from '@ngrx/effects';
import * as fromAuth from '../../core/store/auth';
import * as AuthActions from '../../core/store/auth/auth.actions';

@Injectable({
  providedIn: 'root',
})
export class AuthFacadeService {
  constructor(private actions$: Actions, private store: Store<fromAuth.AuthState>) {}

  public logout$ = this.actions$.pipe(ofType(AuthActions.logout));

  public logoutUser(): void {
    this.store.dispatch(logout());
  }

  public authorizationUser(token: string): void {
    this.store.dispatch(authSuccess({ token }));
  }
}
