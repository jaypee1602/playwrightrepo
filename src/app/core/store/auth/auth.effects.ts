import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {map, catchError, exhaustMap, tap} from 'rxjs/operators';
import {ApiService, StoreService} from '../../services';
import * as AuthActions from './auth.actions';
import {of} from 'rxjs';
import {Router} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {State} from '../index';
import {selectRedirectUrl} from './auth.selectors';
import {routesList} from '../../../constants';


@Injectable()
export class AuthEffects {

  login$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.loginStart),
    exhaustMap(({username, password}) => {
      return this.apiService.login(username, password).pipe(
        map(payload => {
          if (payload.token) {
            return AuthActions.loginSuccess(payload);
          }
          throw new Error('unexpected condition: token not received');
        }),
        catchError(error => of(AuthActions.loginFailure({error: error.message})))
      );
    })
  ));

  loginSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.loginSuccess),
    map(({token}) => {
      this.storeService.store(token);
      return AuthActions.authSuccess({token});
    }))
  );

  redirectAfterLoginSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.loginSuccess),
    tap(() => {
        this.store.pipe(
          select(selectRedirectUrl)).subscribe(
          redirectUrl => {
            const nextUrl = !redirectUrl || redirectUrl === `/${routesList.login}` ? '' : redirectUrl;
            this.router.navigate([nextUrl]);
          }
        );
      }
    )), {dispatch: false});

  loginRedirect$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.loginFailure, AuthActions.loginRedirect),
    tap(() => this.router.navigate([routesList.login]))
  ), {dispatch: false});

  logout$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.logout),
    tap(this.handleLogut)
  ), {dispatch: false});

  logoutFailure$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.loginFailure),
    tap(this.handleLogut)
  ), {dispatch: false});


  private handleLogut = () => {
    this.storeService.remove();
    this.router.navigate([routesList.login]);
  }


  constructor(
    private actions$: Actions,
    private router: Router,
    private store: Store<State>,
    private storeService: StoreService,
    private apiService: ApiService,
  ) {
  }

}
