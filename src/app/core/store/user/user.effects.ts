import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import * as UserActions from './user.actions';
import {map, catchError, exhaustMap} from 'rxjs/operators';
import {ApiService} from '../../services';
import {of} from 'rxjs';


@Injectable()
export class UserEffects {

  loadMyUser$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.MyUserLoad),
    exhaustMap(() => this.apiService.getMyUser()),
    map(user => UserActions.MyUserLoadSuccess({user})),
    catchError(error => of(UserActions.MyUserLoadFail({error})))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}
