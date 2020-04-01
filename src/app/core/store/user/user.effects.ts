import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import * as UserActions from './user.actions';
import {map, catchError, exhaustMap, switchMap} from 'rxjs/operators';
import {ApiService} from '@app/core/services/api.service';
import {of} from 'rxjs';
import {UserRights} from '@app/core/models';


@Injectable()
export class UserEffects {

  loadMyUser$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.MyUserLoad),
    exhaustMap(() => this.apiService.getMyUser()),
    map(user => UserActions.MyUserLoadSuccess({user})),
    catchError(error => of(UserActions.MyUserLoadFail({error})))
  ));

  getUserRights$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.UserRightsLoad),
    switchMap(({user}) => this.apiService.getUserRights(user.id)),
    map((userRights: UserRights) => UserActions.UserRightsLoadSuccess({userRights})),
    catchError(error => of(UserActions.UserRightsLoadFail({error})))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}
