import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, map, switchMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';

import {ApiService} from '@app/core/services/api.service';
import {UsersActions} from './users.actions';

@Injectable()
export class UsersEffects {

  loadUsers$ = createEffect(() => this.actions$.pipe(
    ofType(UsersActions.UsersLoad),
    switchMap(() => this.apiService.getAllUsers()),
    map((users) => UsersActions.UsersLoadSuccess({users})),
    catchError(error => of(UsersActions.UsersLoadFail({error})))
  ));

  loadMyUser$ = createEffect(() => this.actions$.pipe(
    ofType(UsersActions.MyUserLoad),
    switchMap(() => this.apiService.getMyUser()),
    map(user => UsersActions.MyUserLoadSuccess({user})),
    catchError(error => of(UsersActions.MyUserLoadFail({error})))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}
