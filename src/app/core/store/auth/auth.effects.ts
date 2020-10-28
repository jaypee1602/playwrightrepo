import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {tap} from 'rxjs/operators';
import * as AuthActions from './auth.actions';
import {AuthService} from '@app/core/services/auth.service';


@Injectable()
export class AuthEffects {

  logout$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.logout),
    tap(() => {
      this.authService.logout();
    })
  ), {dispatch: false});


  constructor(
    private actions$: Actions,
    private authService: AuthService
  ) {
  }

}
