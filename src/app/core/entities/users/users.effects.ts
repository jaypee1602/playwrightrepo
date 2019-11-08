import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, flatMap, map, switchMap} from 'rxjs/operators';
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

  upsertUser$ = createEffect(() => this.actions$.pipe(
    ofType(UsersActions.UpsertUser),
    switchMap(({user}) => this.apiService.upsertUser(user)),
    map(user => UsersActions.UpsertUserSuccess({user})),
    catchError(error => of(UsersActions.UpsertUserFail({error})))
  ));

  deleteUser$ = createEffect(() => this.actions$.pipe(
    ofType(UsersActions.DeleteUser),
    switchMap(({id}) => this.apiService.deleteUser(id).pipe(
      map(() => UsersActions.DeleteUserSuccess({id, successMessage: 'User removed successfully'})),
      catchError(data => of(UsersActions.DeleteUserFail({error: data.error})))
    ))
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
